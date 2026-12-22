import { useEffect, useRef, useState } from 'react';
import {
  Clock,
  FileText,
  History,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Zap,
} from 'lucide-react';
import type { QuizQuestion } from '../types';
import {
  MAX_UPLOAD_BYTES,
  extractPdfTextRange,
  formatFileSize,
  inspectPdfFile,
} from '../utils/pdfExtractor';
import { sfx } from '../utils/sfx';
import { MockTestRunner } from './MockTestRunner';

interface AiQuizStudioProps {
  studentId?: string;
  studentName?: string;
  onRecordScore: (title: string, score: number, total: number, percentage: number, durationSec: number) => void;
}

interface SavedAiQuiz {
  id: string;
  title: string;
  summary: string;
  difficulty: 'easy' | 'medium' | 'hard';
  quizStyle: string;
  questions: QuizQuestion[];
  createdAt: string;
  elapsedMs?: number;
  mode?: string;
}

type QuizStyle = 'mixed' | 'conceptual' | 'definitions' | 'application';

const STYLE_LABELS: Record<QuizStyle, string> = {
  mixed: 'Balanced Mix',
  conceptual: 'Understand Why',
  definitions: 'Terms & Facts',
  application: 'Real-Life Ideas',
};

function historyStorageKey(studentId: string) {
  return `vedansh_ai_quizzes_v2_${studentId}`;
}

function loadSavedQuizzes(studentId: string): SavedAiQuiz[] {
  try {
    const raw = localStorage.getItem(historyStorageKey(studentId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveQuizzes(studentId: string, list: SavedAiQuiz[]) {
  try {
    localStorage.setItem(historyStorageKey(studentId), JSON.stringify(list.slice(0, 12)));
  } catch {
    // ignore storage quota errors
  }
}

function uploadFileWithProgress(
  file: File,
  onProgress: (pct: number) => void
): Promise<{ uploadId: string; name: string; mimeType: string; sizeBytes: number }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/ai/upload-file');
    xhr.setRequestHeader('Content-Type', file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'application/octet-stream'));
    xhr.setRequestHeader('X-File-Name', encodeURIComponent(file.name));

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && ev.total > 0) {
        onProgress(Math.min(100, Math.round((ev.loaded / ev.total) * 100)));
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && data.uploadId) {
          resolve(data);
        } else {
          reject(new Error(data.error || `Upload failed (${xhr.status})`));
        }
      } catch {
        reject(new Error('Could not read upload response from server.'));
      }
    };

    xhr.onerror = () => reject(new Error('Network interrupted while uploading. Please try again.'));
    xhr.send(file);
  });
}

export function AiQuizStudio({
  studentId = 'default',
  studentName = 'friend',
  onRecordScore,
}: AiQuizStudioProps) {
  const [notesText, setNotesText] = useState('');
  const [topicTitle, setTopicTitle] = useState('');
  const [questionCount, setQuestionCount] = useState(10);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [quizStyle, setQuizStyle] = useState<QuizStyle>('mixed');
  const [speedMode, setSpeedMode] = useState<'fast' | 'deep'>('fast');

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pdfMeta, setPdfMeta] = useState<{
    pageCount: number;
    hasSelectableText: boolean;
    startPage: number;
    endPage: number;
  } | null>(null);
  const [inspectingFile, setInspectingFile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [loading, setLoading] = useState(false);
  const [stageLabel, setStageLabel] = useState('');
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [generated, setGenerated] = useState<SavedAiQuiz | null>(null);
  const [savedHistory, setSavedHistory] = useState<SavedAiQuiz[]>(() => loadSavedQuizzes(studentId));
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [poolStatus, setPoolStatus] = useState<{
    configured: boolean;
    poolSize: number;
    availableCount: number;
    coolingCount?: number;
    totalFailovers?: number;
    maxUploadMb?: number;
    slots?: Array<{
      id: number;
      label: string;
      state: 'ready' | 'cooling' | 'revoked';
      cooldownSecondsLeft?: number;
      successes: number;
      quotaHits: number;
    }>;
  } | null>(null);
  const [refreshingPool, setRefreshingPool] = useState(false);

  useEffect(() => {
    setSavedHistory(loadSavedQuizzes(studentId));
  }, [studentId]);

  const loadPoolStatus = async () => {
    setRefreshingPool(true);
    try {
      const r = await fetch('/api/ai/status');
      if (r.ok) {
        setPoolStatus(await r.json());
      }
    } catch {
      // ignore transient network errors
    } finally {
      setRefreshingPool(false);
    }
  };

  useEffect(() => {
    loadPoolStatus();
  }, []);

  const acceptFile = async (file: File) => {
    if (file.size > MAX_UPLOAD_BYTES) {
      setError(`That file is ${formatFileSize(file.size)}. Please pick one up to 50 MB.`);
      return;
    }

    const lower = file.name.toLowerCase();
    const isPdf = file.type === 'application/pdf' || lower.endsWith('.pdf');
    const isText =
      file.type === 'text/plain' ||
      lower.endsWith('.txt') ||
      lower.endsWith('.md') ||
      lower.endsWith('.csv');
    const isImage =
      file.type === 'image/png' ||
      file.type === 'image/jpeg' ||
      file.type === 'image/webp' ||
      /\.(png|jpe?g|webp)$/i.test(lower);

    if (!isPdf && !isText && !isImage) {
      setError('Please pick a PDF, TXT/MD note, or a clear PNG/JPG photo of your notes.');
      return;
    }

    setError(null);
    setSelectedFile(file);
    setPdfMeta(null);
    sfx.playTap();

    if (isPdf) {
      setInspectingFile(true);
      try {
        const info = await inspectPdfFile(file);
        setPdfMeta({
          pageCount: info.pageCount,
          hasSelectableText: info.hasSelectableText,
          startPage: 1,
          endPage: Math.min(info.pageCount, 20),
        });
      } catch {
        // If browser PDF inspection fails (e.g. encrypted or unusual PDF), we'll stream directly to the server
        setPdfMeta({
          pageCount: 0,
          hasSelectableText: false,
          startPage: 1,
          endPage: 1,
        });
      } finally {
        setInspectingFile(false);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void acceptFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void acceptFile(file);
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    setPdfMeta(null);
    setError(null);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notesText.trim() && !selectedFile) {
      setError('Drop a PDF, photo, or text file above — or paste your notes below — and I’ll build your quiz.');
      return;
    }

    setLoading(true);
    setError(null);
    setProgressPct(null);
    sfx.playPop();

    let uploadedIdToClean: string | null = null;

    try {
      let extractedText = '';
      let uploadId = '';
      let fileName = selectedFile?.name || '';

      if (selectedFile) {
        const lower = selectedFile.name.toLowerCase();
        const isPdf = selectedFile.type === 'application/pdf' || lower.endsWith('.pdf');
        const isText =
          selectedFile.type === 'text/plain' ||
          lower.endsWith('.txt') ||
          lower.endsWith('.md') ||
          lower.endsWith('.csv');

        if (isText) {
          setStageLabel('Reading your text notes…');
          extractedText = (await selectedFile.text()).slice(0, 52000);
        } else if (isPdf && pdfMeta?.hasSelectableText) {
          // Fast path: extract text right in the browser — skips uploading up to 50 MB!
          setStageLabel(
            pdfMeta.pageCount > 1
              ? `Reading pages ${pdfMeta.startPage}–${pdfMeta.endPage} in your browser…`
              : 'Reading your PDF in your browser…'
          );
          setProgressPct(10);
          const result = await extractPdfTextRange(selectedFile, {
            startPage: pdfMeta.startPage,
            endPage: pdfMeta.endPage,
            onProgress: (pct) => setProgressPct(pct),
          });
          extractedText = result.text;

          // Safety fallback: if chosen page range happened to be scanned images, stream the PDF directly
          if (extractedText.trim().length < 80) {
            setStageLabel(`Pages look scanned — uploading ${formatFileSize(selectedFile.size)} directly…`);
            setProgressPct(0);
            const up = await uploadFileWithProgress(selectedFile, (pct) => setProgressPct(pct));
            uploadId = up.uploadId;
            uploadedIdToClean = up.uploadId;
            extractedText = '';
          }
        } else {
          // Direct 50 MB binary streaming path (scanned PDFs & photos)
          setStageLabel(`Uploading ${formatFileSize(selectedFile.size)}…`);
          setProgressPct(0);
          const up = await uploadFileWithProgress(selectedFile, (pct) => setProgressPct(pct));
          uploadId = up.uploadId;
          uploadedIdToClean = up.uploadId;
        }
      }

      setProgressPct(null);
      setStageLabel(
        speedMode === 'fast'
          ? `Writing ${questionCount} quick questions for you…`
          : `Carefully crafting ${questionCount} thoughtful questions…`
      );

      const res = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notesText,
          extractedText: extractedText || undefined,
          uploadId: uploadId || undefined,
          fileName: fileName || undefined,
          topicTitle,
          questionCount,
          difficulty,
          quizStyle,
          speedMode,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.error || 'Could not generate quiz.');
      }

      uploadedIdToClean = null; // server cleans up after generation

      const questions: QuizQuestion[] = payload.quiz.questions.map(
        (q: { question: string; options: string[]; correctIndex: number; explanation: string }, i: number) => ({
          id: `ai-q-${Date.now()}-${i}`,
          question: q.question,
          options: q.options.slice(0, 4) as [string, string, string, string],
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        })
      );

      const quizRecord: SavedAiQuiz = {
        id: `saved-${Date.now()}`,
        title: payload.quiz.title,
        summary: payload.quiz.summary,
        difficulty,
        quizStyle,
        questions,
        createdAt: new Date().toISOString(),
        elapsedMs: payload.meta?.elapsedMs,
        mode: payload.meta?.mode,
      };

      setGenerated(quizRecord);
      const nextHistory = [quizRecord, ...savedHistory].slice(0, 12);
      setSavedHistory(nextHistory);
      saveQuizzes(studentId, nextHistory);
      sfx.playMastered();
    } catch (err) {
      if (uploadedIdToClean) {
        fetch(`/api/ai/upload-file/${uploadedIdToClean}`, { method: 'DELETE' }).catch(() => {});
      }
      setError(err instanceof Error ? err.message : 'Something went wrong while building your quiz.');
    } finally {
      setLoading(false);
      setStageLabel('');
      setProgressPct(null);
      loadPoolStatus();
    }
  };

  const handleDeleteHistory = (id: string) => {
    const next = savedHistory.filter((q) => q.id !== id);
    setSavedHistory(next);
    saveQuizzes(studentId, next);
  };

  const modeLabel = (mode?: string) => {
    if (mode === 'instant-text') return 'Instant Text Mode';
    if (mode === 'files-api-50mb') return 'Large PDF Stream';
    if (mode === 'inline-file') return 'Direct Vision Mode';
    return 'Custom Notes';
  };

  if (generated) {
    return (
      <div className="space-y-5 animate-fade-up">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-sky-700 flex flex-wrap items-center gap-2">
              <span>Built for {studentName}</span>
              {generated.elapsedMs ? (
                <span className="font-mono text-slate-500">
                  · Ready in {(generated.elapsedMs / 1000).toFixed(1)}s
                </span>
              ) : null}
              {generated.mode ? (
                <span className="text-slate-500">· {modeLabel(generated.mode)}</span>
              ) : null}
            </p>
            <h2 className="text-2xl font-display font-bold text-slate-900">{generated.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{generated.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => setGenerated(null)}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Make Another Quiz
          </button>
        </div>

        <MockTestRunner
          title={generated.title}
          subtitle={`${generated.questions.length} custom questions · ${generated.difficulty} · ${STYLE_LABELS[generated.quizStyle as QuizStyle] || 'Balanced Mix'}`}
          questions={generated.questions}
          accentHex="#0284C7"
          onComplete={({ score, total, percentage, durationSec }) =>
            onRecordScore(generated.title, score, total, percentage, durationSec)
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-up">
      <div className="space-y-2">
        <h2 className="text-3xl font-display font-bold text-slate-900">Turn Any PDF Into a Quiz</h2>
        <p className="text-slate-600 leading-relaxed">
          Drop a whole textbook chapter (up to <strong className="text-slate-800">50 MB</strong>), snap a photo of your notebook, or paste rough notes.
          Text-based PDFs are read right in your browser so your quiz arrives in seconds.
        </p>

        {poolStatus && (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <ShieldCheck className={`w-4 h-4 ${poolStatus.configured ? 'text-emerald-600' : 'text-amber-600'}`} />
                <span className={poolStatus.configured ? 'text-emerald-800' : 'text-amber-800'}>
                  {poolStatus.configured
                    ? `API Failover Pool: ${poolStatus.availableCount} of ${poolStatus.poolSize} server key${poolStatus.poolSize === 1 ? '' : 's'} ready${poolStatus.totalFailovers ? ` · ${poolStatus.totalFailovers} auto-switch${poolStatus.totalFailovers === 1 ? '' : 'es'}` : ''} · 50 MB max`
                    : 'No server Gemini key detected yet. Add GEMINI_API_KEY (or GEMINI_API_KEYS / GEMINI_API_KEY_2...) in Settings → Secrets.'}
                </span>
              </div>
              <button
                type="button"
                onClick={loadPoolStatus}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshingPool ? 'animate-spin' : ''}`} /> Refresh
              </button>
            </div>
            {poolStatus.slots && poolStatus.slots.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {poolStatus.slots.map((slot) => (
                  <div
                    key={slot.id}
                    className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border tabular-nums ${
                      slot.state === 'ready'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : slot.state === 'cooling'
                          ? 'bg-amber-50 border-amber-200 text-amber-800'
                          : 'bg-rose-50 border-rose-200 text-rose-800'
                    }`}
                  >
                    {slot.label}:{' '}
                    {slot.state === 'ready'
                      ? 'Ready'
                      : slot.state === 'cooling'
                        ? `Cooling (${slot.cooldownSecondsLeft ?? 0}s)`
                        : 'Invalid'}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <form onSubmit={handleGenerate} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-5">
        {/* Drop Zone (50 MB) */}
        <div>
          <label
            htmlFor="study-file-upload"
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-6 text-center transition-colors cursor-pointer ${
              isDragging
                ? 'border-[#0284C7] bg-sky-50'
                : selectedFile
                  ? 'border-emerald-300 bg-emerald-50/40'
                  : 'border-slate-300 hover:border-[#0284C7] hover:bg-sky-50/40'
            }`}
          >
            <Upload className={`w-7 h-7 mb-2 ${selectedFile ? 'text-emerald-600' : 'text-[#0284C7]'}`} />
            <span className="text-sm font-semibold text-slate-900">
              {selectedFile
                ? `${selectedFile.name} (${formatFileSize(selectedFile.size)})`
                : 'Drag & drop your PDF, notes, or photo here'}
            </span>
            <span className="text-xs text-slate-500 mt-1">
              {inspectingFile
                ? 'Checking pages so we can read it fast…'
                : selectedFile && pdfMeta
                  ? pdfMeta.pageCount > 0
                    ? `${pdfMeta.pageCount} pages · ${pdfMeta.hasSelectableText ? 'Instant text extraction enabled (super fast!)' : 'Scanned PDF — will stream directly up to 50 MB'}`
                    : 'Ready to upload directly (up to 50 MB)'
                  : 'Supports PDF, TXT, MD, PNG, JPG & WEBP up to 50 MB'}
            </span>
            <input
              ref={fileInputRef}
              id="study-file-upload"
              type="file"
              accept=".pdf,.txt,.md,.csv,.png,.jpg,.jpeg,.webp"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          {selectedFile && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              {pdfMeta && pdfMeta.pageCount > 1 && pdfMeta.hasSelectableText ? (
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                  <span className="font-semibold">Pages to quiz:</span>
                  <input
                    type="number"
                    min={1}
                    max={pdfMeta.endPage}
                    value={pdfMeta.startPage}
                    aria-label="Start page"
                    onChange={(e) =>
                      setPdfMeta((prev) =>
                        prev ? { ...prev, startPage: Math.max(1, Math.min(prev.endPage, Number(e.target.value) || 1)) } : prev
                      )
                    }
                    className="w-14 px-2 py-1 rounded-lg border border-slate-200 bg-white text-center font-mono tabular-nums"
                  />
                  <span>to</span>
                  <input
                    type="number"
                    min={pdfMeta.startPage}
                    max={pdfMeta.pageCount}
                    value={pdfMeta.endPage}
                    aria-label="End page"
                    onChange={(e) =>
                      setPdfMeta((prev) =>
                        prev ? { ...prev, endPage: Math.max(prev.startPage, Math.min(prev.pageCount, Number(e.target.value) || prev.pageCount)) } : prev
                      )
                    }
                    className="w-14 px-2 py-1 rounded-lg border border-slate-200 bg-white text-center font-mono tabular-nums"
                  />
                  <span className="text-slate-400 font-mono">of {pdfMeta.pageCount}</span>
                </div>
              ) : (
                <span className="text-xs text-emerald-700 font-medium">
                  {selectedFile.type.startsWith('image/') ? 'Image ready — we’ll read your notes visually' : 'File attached and ready'}
                </span>
              )}

              <button
                type="button"
                onClick={clearSelectedFile}
                className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
              >
                Remove file
              </button>
            </div>
          )}
        </div>

        {/* Options Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ai-topic" className="block text-sm font-medium text-slate-700 mb-1.5">
              Give it a name (optional)
            </label>
            <input
              id="ai-topic"
              type="text"
              value={topicTitle}
              onChange={(e) => setTopicTitle(e.target.value)}
              placeholder="e.g. Ch 4 Metals Revision"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ai-count" className="block text-sm font-medium text-slate-700 mb-1.5">
                How many Qs?
              </label>
              <select
                id="ai-count"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value={5}>5 Quick Qs</option>
                <option value={10}>10 Qs</option>
                <option value={15}>15 Qs</option>
                <option value={20}>20 Qs</option>
                <option value={25}>25 Qs</option>
                <option value={30}>30 Mega Qs</option>
              </select>
            </div>
            <div>
              <label htmlFor="ai-diff" className="block text-sm font-medium text-slate-700 mb-1.5">
                Difficulty
              </label>
              <select
                id="ai-diff"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as 'easy' | 'medium' | 'hard')}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="easy">Easy &amp; Warm-up</option>
                <option value="medium">Standard Exam</option>
                <option value="hard">Tricky Challenge</option>
              </select>
            </div>
          </div>
        </div>

        {/* Style & Speed Row */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ai-style" className="block text-sm font-medium text-slate-700 mb-1.5">
              Question style
            </label>
            <select
              id="ai-style"
              value={quizStyle}
              onChange={(e) => setQuizStyle(e.target.value as QuizStyle)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {(Object.entries(STYLE_LABELS) as Array<[QuizStyle, string]>).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-700 mb-1.5">Generation speed</span>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
              <button
                type="button"
                onClick={() => setSpeedMode('fast')}
                className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  speedMode === 'fast' ? 'bg-white text-[#0284C7] shadow-sm' : 'text-slate-600'
                }`}
              >
                <Zap className="w-3.5 h-3.5" /> Fast (2–5s)
              </button>
              <button
                type="button"
                onClick={() => setSpeedMode('deep')}
                className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  speedMode === 'deep' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                <Clock className="w-3.5 h-3.5" /> Thoughtful
              </button>
            </div>
          </div>
        </div>

        {/* Text Notes */}
        <div>
          <label htmlFor="notes-textarea" className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
            <FileText className="w-4 h-4 text-slate-400" />
            Or paste your notes right here
          </label>
          <textarea
            id="notes-textarea"
            rows={4}
            value={notesText}
            onChange={(e) => setNotesText(e.target.value)}
            placeholder="Paste textbook paragraphs, bullet points, or definitions you want to practise…"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
          />
        </div>

        {loading && (
          <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-sky-900">
              <span className="inline-flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#0284C7]" />
                {stageLabel || 'Working on your quiz…'}
              </span>
              {progressPct !== null && <span className="font-mono tabular-nums">{progressPct}%</span>}
            </div>
            <div className="h-2 rounded-full bg-sky-100 overflow-hidden">
              <div
                className={`h-full rounded-full bg-[#0284C7] transition-all duration-300 ${
                  progressPct === null ? 'w-2/3 animate-pulse' : ''
                }`}
                style={progressPct !== null ? { width: `${progressPct}%` } : undefined}
              />
            </div>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
            {error}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500">
            Quizzes save locally so you can retake them anytime.
          </p>
          <button
            type="submit"
            disabled={loading || inspectingFile}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] disabled:opacity-60 cursor-pointer shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Building…
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Build My Quiz
              </>
            )}
          </button>
        </div>
      </form>

      {/* Saved AI Quizzes History */}
      {savedHistory.length > 0 && (
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-display font-bold text-slate-800 inline-flex items-center gap-2">
            <History className="w-4 h-4 text-slate-500" /> Your Saved PDF &amp; Notes Quizzes
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {savedHistory.map((q) => (
              <div
                key={q.id}
                className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    sfx.playTap();
                    setGenerated(q);
                  }}
                  className="text-left flex-1 min-w-0 cursor-pointer group"
                >
                  <div className="text-sm font-semibold text-slate-900 truncate group-hover:text-[#0284C7]">
                    {q.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {q.questions.length} Qs · {q.difficulty}
                    {q.elapsedMs ? ` · ${(q.elapsedMs / 1000).toFixed(1)}s` : ''}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteHistory(q.id)}
                  aria-label={`Delete saved quiz ${q.title}`}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
