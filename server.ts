import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { extractNamedApiKeysFromEnv, GeminiKeyPool } from './src/server/keyPool.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const MAX_FILE_BYTES = 50 * 1024 * 1024; // 50 MB exact
const INLINE_THRESHOLD_BYTES = 4 * 1024 * 1024; // Inline < 4 MB for zero-roundtrip speed; Files API for 4–50 MB
const UPLOAD_DIR = path.join(os.tmpdir(), 'vedansh-quiz-uploads');
const UPLOAD_ID_RE = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;

const ALLOWED_MIME = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
  'text/plain',
]);

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

interface StoredUploadMeta {
  id: string;
  filePath: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: number;
}

const uploadRegistry = new Map<string, StoredUploadMeta>();

function removeStoredUpload(id: string) {
  const entry = uploadRegistry.get(id);
  if (!entry) return;
  uploadRegistry.delete(id);
  fs.promises.unlink(entry.filePath).catch(() => {});
}

// Periodically expire abandoned temp uploads older than 20 minutes
setInterval(() => {
  const cutoff = Date.now() - 20 * 60 * 1000;
  for (const [id, entry] of uploadRegistry.entries()) {
    if (entry.createdAt < cutoff) {
      removeStoredUpload(id);
    }
  }
}, 5 * 60 * 1000).unref();

const keyPool = new GeminiKeyPool(extractNamedApiKeysFromEnv(process.env));

interface GeneratedQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface GeneratedQuizPayload {
  title: string;
  summary: string;
  questions: GeneratedQuizQuestion[];
}

function createClient(apiKey: string) {
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function safeParseQuizJson(raw: string): GeneratedQuizPayload {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const jsonText = fenced ? fenced[1].trim() : trimmed;
  const parsed = JSON.parse(jsonText) as Partial<GeneratedQuizPayload>;

  if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    throw new Error('AI returned an empty quiz. Please try again with more detailed notes.');
  }

  const questions: GeneratedQuizQuestion[] = parsed.questions
    .filter((q) => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length >= 2)
    .map((q) => {
      const options = q.options.slice(0, 4).map((o) => String(o));
      while (options.length < 4) {
        options.push('None of the above');
      }
      const correctIndex =
        typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex < options.length
          ? Math.floor(q.correctIndex)
          : 0;
      return {
        question: q.question.trim(),
        options,
        correctIndex,
        explanation:
          typeof q.explanation === 'string' && q.explanation.trim()
            ? q.explanation.trim()
            : 'Review the uploaded study material for this concept.',
      };
    });

  if (questions.length === 0) {
    throw new Error('Could not parse valid multiple-choice questions from the response.');
  }

  return {
    title:
      typeof parsed.title === 'string' && parsed.title.trim()
        ? parsed.title.trim()
        : 'Custom Study Quiz',
    summary:
      typeof parsed.summary === 'string' && parsed.summary.trim()
        ? parsed.summary.trim()
        : 'Quiz generated from your uploaded study material.',
    questions,
  };
}

function sanitizeFileName(raw: string): string {
  const base = path.basename(raw || 'notes.pdf').replace(/[^\w.\- ()]/g, '_');
  return base.slice(0, 120) || 'notes.pdf';
}

async function startServer() {
  const app = express();

  // Streaming binary upload endpoint up to 50 MB (zero base64 RAM bloat)
  app.post('/api/ai/upload-file', (req, res) => {
    const rawMime = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    const rawNameHeader = req.headers['x-file-name'];
    let fileName = 'notes.pdf';
    if (typeof rawNameHeader === 'string' && rawNameHeader) {
      try {
        fileName = sanitizeFileName(decodeURIComponent(rawNameHeader));
      } catch {
        fileName = sanitizeFileName(rawNameHeader);
      }
    }

    const mimeType = ALLOWED_MIME.has(rawMime)
      ? rawMime
      : fileName.toLowerCase().endsWith('.pdf')
        ? 'application/pdf'
        : fileName.toLowerCase().endsWith('.txt')
          ? 'text/plain'
          : '';

    if (!mimeType) {
      req.resume();
      res.status(400).json({ error: 'Unsupported file type. Upload a PDF, TXT, PNG, JPG, or WEBP file.' });
      return;
    }

    const contentLengthHeader = Number(req.headers['content-length'] || 0);
    if (contentLengthHeader > MAX_FILE_BYTES) {
      req.resume();
      res.status(413).json({ error: 'File exceeds the 50 MB upload limit.' });
      return;
    }

    const uploadId = crypto.randomUUID();
    const ext =
      mimeType === 'application/pdf' ? '.pdf' :
      mimeType === 'image/png' ? '.png' :
      mimeType === 'image/webp' ? '.webp' :
      mimeType === 'image/jpeg' ? '.jpg' : '.txt';
    const filePath = path.join(UPLOAD_DIR, `${uploadId}${ext}`);
    const writeStream = fs.createWriteStream(filePath);

    let received = 0;
    let aborted = false;

    const failUpload = (status: number, error: string) => {
      if (aborted) return;
      aborted = true;
      writeStream.destroy();
      fs.promises.unlink(filePath).catch(() => {});
      if (!res.headersSent) {
        res.status(status).json({ error });
      }
    };

    req.on('data', (chunk: Buffer) => {
      if (aborted) return;
      received += chunk.length;
      if (received > MAX_FILE_BYTES) {
        failUpload(413, 'File exceeds the 50 MB upload limit.');
        req.destroy();
      }
    });

    req.on('error', () => failUpload(500, 'Upload interrupted. Please try again.'));
    writeStream.on('error', () => failUpload(500, 'Server failed to store uploaded file.'));

    writeStream.on('finish', () => {
      if (aborted) return;
      if (received === 0) {
        failUpload(400, 'Uploaded file is empty.');
        return;
      }
      uploadRegistry.set(uploadId, {
        id: uploadId,
        filePath,
        originalName: fileName,
        mimeType,
        sizeBytes: received,
        createdAt: Date.now(),
      });
      res.json({
        uploadId,
        name: fileName,
        mimeType,
        sizeBytes: received,
      });
    });

    req.pipe(writeStream);
  });

  app.delete('/api/ai/upload-file/:id', (req, res) => {
    const id = req.params.id;
    if (UPLOAD_ID_RE.test(id)) {
      removeStoredUpload(id);
    }
    res.json({ ok: true });
  });

  // Standard JSON middleware for all other routes
  app.use(express.json({ limit: '16mb' }));

  app.get('/api/ai/status', (_req, res) => {
    keyPool.syncFromEnv(process.env);
    res.json({
      ...keyPool.getStatus(),
      maxUploadMb: 50,
    });
  });

  app.post('/api/ai/generate-quiz', async (req, res) => {
    const startedAt = Date.now();
    let keepUploadId: string | null = null;
    try {
      const {
        notesText,
        extractedText,
        uploadId,
        fileBase64,
        fileMimeType,
        fileName,
        questionCount = 10,
        difficulty = 'medium',
        quizStyle = 'mixed',
        speedMode = 'fast',
        topicTitle = '',
        retainUpload = false,
      } = req.body ?? {};

      const cleanNotes = typeof notesText === 'string' ? notesText.trim() : '';
      const cleanExtracted = typeof extractedText === 'string' ? extractedText.trim() : '';
      const hasLegacyBase64 = typeof fileBase64 === 'string' && fileBase64.length > 0;

      let storedUpload: StoredUploadMeta | undefined;
      if (typeof uploadId === 'string' && uploadId.length > 0) {
        if (!UPLOAD_ID_RE.test(uploadId)) {
          res.status(400).json({ error: 'Invalid upload reference. Please re-upload your file.' });
          return;
        }
        storedUpload = uploadRegistry.get(uploadId);
        if (!storedUpload || !fs.existsSync(storedUpload.filePath)) {
          res.status(404).json({ error: 'Uploaded file expired. Please upload it again.' });
          return;
        }
        keepUploadId = retainUpload ? uploadId : null;
      }

      if (!cleanNotes && !cleanExtracted && !storedUpload && !hasLegacyBase64) {
        res.status(400).json({ error: 'Please upload a PDF/notes file or paste your study notes first.' });
        return;
      }

      if (hasLegacyBase64 && (!fileMimeType || !ALLOWED_MIME.has(fileMimeType))) {
        res.status(400).json({
          error: 'Unsupported file type. Upload a PDF, TXT, PNG, JPG, or WEBP file.',
        });
        return;
      }

      const targetCount = Math.min(30, Math.max(5, Number(questionCount) || 10));
      const safeDifficulty = ['easy', 'medium', 'hard'].includes(difficulty) ? difficulty : 'medium';
      const styleInstruction =
        quizStyle === 'conceptual'
          ? 'Focus on understanding WHY and HOW concepts work rather than rote recall.'
          : quizStyle === 'definitions'
            ? 'Focus on exact definitions, key terms, dates, formulas, and factual recall.'
            : quizStyle === 'application'
              ? 'Focus on real-life examples, word problems, scenarios, and higher-order thinking.'
              : 'Balance definitions, conceptual understanding, and real-world application questions.';

      const thinkingLevel: 'minimal' | 'low' = speedMode === 'deep' ? 'low' : 'minimal';

      const prompt = `Create exactly ${targetCount} multiple-choice quiz questions (${safeDifficulty} difficulty) for a Class 7 NCERT student strictly based on the provided material${topicTitle ? ` about "${String(topicTitle).slice(0, 120)}"` : ''}.
Style: ${styleInstruction}
Rules:
- One clear question per item, exactly 4 distinct options, accurate correctIndex (0-3).
- Concise 1-sentence explanation citing the concept from the material.
- Short quiz title and 1-sentence summary.`;

      const textContextBlocks: Array<{ type: 'text'; text: string }> = [];
      let modeUsed: 'instant-text' | 'inline-file' | 'files-api-50mb' = 'instant-text';

      if (cleanExtracted) {
        textContextBlocks.push({
          type: 'text',
          text: `Extracted PDF Content (${sanitizeFileName(String(fileName || 'document.pdf'))}):\n${cleanExtracted.slice(0, 52000)}`,
        });
      }

      if (cleanNotes) {
        textContextBlocks.push({
          type: 'text',
          text: `Student Study Notes:\n${cleanNotes.slice(0, 40000)}`,
        });
      }

      // Check inline vs Files API mode
      const needsFileUpload = Boolean(storedUpload && storedUpload.mimeType !== 'text/plain');
      if (storedUpload && storedUpload.mimeType === 'text/plain') {
        const textContent = await fs.promises.readFile(storedUpload.filePath, 'utf8');
        textContextBlocks.push({
          type: 'text',
          text: `Uploaded File (${storedUpload.originalName}):\n${textContent.slice(0, 52000)}`,
        });
      }

      keyPool.syncFromEnv(process.env);
      const { result, slotId, attempts, failovers } = await keyPool.execute(async (apiKey) => {
        const ai = createClient(apiKey);
        let remoteFileName: string | null = null;

        try {
          const inputBlocks: Array<
            | { type: 'text'; text: string }
            | { type: 'document'; mime_type: string; data?: string; uri?: string }
            | { type: 'image'; mime_type: string; data?: string; uri?: string }
          > = [];

          if (needsFileUpload && storedUpload) {
            if (storedUpload.sizeBytes <= INLINE_THRESHOLD_BYTES) {
              modeUsed = 'inline-file';
              const buf = await fs.promises.readFile(storedUpload.filePath);
              const b64 = buf.toString('base64');
              if (storedUpload.mimeType === 'application/pdf') {
                inputBlocks.push({ type: 'document', mime_type: 'application/pdf', data: b64 });
              } else {
                inputBlocks.push({ type: 'image', mime_type: storedUpload.mimeType, data: b64 });
              }
            } else {
              modeUsed = 'files-api-50mb';
              const uploaded = await ai.files.upload({
                file: storedUpload.filePath,
                config: {
                  mimeType: storedUpload.mimeType,
                  displayName: storedUpload.originalName,
                },
              });
              remoteFileName = uploaded.name || null;

              // Wait briefly if Gemini is still indexing a large PDF
              let fileState = uploaded.state;
              let fileUri = uploaded.uri;
              let pollAttempts = 0;
              while (fileState === 'PROCESSING' && uploaded.name && pollAttempts < 18) {
                await new Promise((r) => setTimeout(r, 1000));
                const check = await ai.files.get({ name: uploaded.name });
                fileState = check.state;
                fileUri = check.uri;
                pollAttempts += 1;
              }
              if (fileState === 'FAILED') {
                throw new Error('Could not process this PDF file. Please try selecting a smaller page range.');
              }
              if (!fileUri) {
                throw new Error('File upload did not return a valid document URI.');
              }

              if (storedUpload.mimeType === 'application/pdf') {
                inputBlocks.push({ type: 'document', mime_type: 'application/pdf', uri: fileUri });
              } else {
                inputBlocks.push({ type: 'image', mime_type: storedUpload.mimeType, uri: fileUri });
              }
            }
          } else if (hasLegacyBase64 && fileMimeType) {
            modeUsed = 'inline-file';
            if (fileMimeType === 'application/pdf') {
              inputBlocks.push({ type: 'document', mime_type: 'application/pdf', data: fileBase64 });
            } else if (fileMimeType.startsWith('image/')) {
              inputBlocks.push({ type: 'image', mime_type: fileMimeType, data: fileBase64 });
            } else if (fileMimeType === 'text/plain') {
              modeUsed = 'instant-text';
              const decoded = Buffer.from(fileBase64, 'base64').toString('utf8');
              inputBlocks.push({
                type: 'text',
                text: `Uploaded File (${sanitizeFileName(String(fileName || 'notes.txt'))}):\n${decoded.slice(0, 52000)}`,
              });
            }
          }

          inputBlocks.push(...textContextBlocks);
          inputBlocks.push({ type: 'text', text: prompt });

          const interaction = await ai.interactions.create({
            model: 'gemini-helium',
            input: inputBlocks,
            system_instruction:
              'You are a fast, accurate Class 7 NCERT quiz maker. Return strictly valid JSON matching the requested schema. No markdown fences or extra text.',
            generation_config: {
              thinking_level: thinkingLevel,
            },
            store: false,
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  summary: { type: 'string' },
                  questions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        question: { type: 'string' },
                        options: {
                          type: 'array',
                          items: { type: 'string' },
                        },
                        correctIndex: { type: 'integer' },
                        explanation: { type: 'string' },
                      },
                      required: ['question', 'options', 'correctIndex', 'explanation'],
                    },
                  },
                },
                required: ['title', 'summary', 'questions'],
              },
            },
          });

          const outputText = interaction.output_text?.trim();
          if (!outputText) {
            throw new Error('The AI service returned an empty response.');
          }
          return safeParseQuizJson(outputText);
        } finally {
          if (remoteFileName) {
            ai.files.delete({ name: remoteFileName }).catch(() => {});
          }
        }
      });

      if (storedUpload && !keepUploadId) {
        removeStoredUpload(storedUpload.id);
      }

      res.json({
        quiz: result,
        meta: {
          keySlotUsed: slotId,
          attempts,
          failovers,
          poolSize: keyPool.size(),
          elapsedMs: Date.now() - startedAt,
          mode: modeUsed,
        },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate quiz.';
      const status =
        /No Gemini API key/i.test(message) ? 503 :
        /quota|429|RESOURCE_EXHAUSTED/i.test(message) ? 429 :
        /exceeds|too large/i.test(message) ? 413 :
        500;
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/ai/expand-notes', async (req, res) => {
    try {
      const { subjectName, chapterTitle, existingSummary, focus = 'examples' } = req.body ?? {};
      if (typeof chapterTitle !== 'string' || !chapterTitle.trim()) {
        res.status(400).json({ error: 'Chapter title is required.' });
        return;
      }

      const focusLabel =
        focus === 'mnemonics'
          ? 'creative memory tricks, mnemonics, and quick recall cues'
          : focus === 'qa'
            ? '3 likely Class 7 exam short-answer questions with model answers'
            : '2 detailed worked examples or real-life analogies explaining the core concepts step by step';

      const prompt = `You are a friendly NCERT Class 7 teacher for ${String(subjectName || 'Class 7')}.
Chapter: "${chapterTitle.trim()}".
Context: ${String(existingSummary || '').slice(0, 1200)}
Generate ${focusLabel} tailored for a Class 7 student. Respond in the same language/script as the chapter title (Hindi Devanagari for Hindi, simple Sanskrit+English/Hindi for Sanskrit, clear English otherwise). Keep it super clear, well-structured, and exam-ready using plain text headings and bullet points (no HTML).`;

      keyPool.syncFromEnv(process.env);
      const { result, slotId, attempts, failovers } = await keyPool.execute(async (apiKey) => {
        const ai = createClient(apiKey);
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          input: prompt,
          generation_config: {
            thinking_level: 'minimal',
          },
          store: false,
        });
        const text = interaction.output_text?.trim();
        if (!text) throw new Error('The AI service returned an empty note.');
        return text;
      });

      res.json({
        content: result,
        meta: { keySlotUsed: slotId, attempts, failovers, poolSize: keyPool.size() },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate extra study notes.';
      const status =
        /No Gemini API key/i.test(message) ? 503 :
        /quota|429|RESOURCE_EXHAUSTED/i.test(message) ? 429 :
        500;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname);
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`vedansh quizzerr running at http://localhost:${PORT} (pooled API keys: ${keyPool.size()}, max PDF upload: 50 MB)`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
