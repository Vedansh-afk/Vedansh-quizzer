import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export const MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB

export interface PdfInspection {
  pageCount: number;
  hasSelectableText: boolean;
  sampleChars: number;
}

export interface PdfExtractionResult {
  text: string;
  pageCount: number;
  extractedPages: number;
  charCount: number;
  wordCount: number;
  sampled: boolean;
}

export function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(bytes >= 10 * 1024 * 1024 ? 1 : 2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/**
 * Quickly inspects a PDF file (page count + whether it has selectable text)
 * without loading or rendering every page into memory.
 */
export async function inspectPdfFile(file: File): Promise<PdfInspection> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
    disableFontFace: true,
  });
  const doc = await loadingTask.promise;
  try {
    const pagesToProbe = Math.min(3, doc.numPages);
    let sampleChars = 0;
    for (let p = 1; p <= pagesToProbe; p++) {
      const page = await doc.getPage(p);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .join(' ')
        .trim();
      sampleChars += pageText.length;
      page.cleanup();
    }
    return {
      pageCount: doc.numPages,
      hasSelectableText: sampleChars >= 120,
      sampleChars,
    };
  } finally {
    await loadingTask.destroy();
  }
}

/**
 * Extracts clean text from a PDF page range directly in the browser.
 * Avoids uploading huge 50 MB files over the network when text is selectable,
 * making quiz generation dramatically faster.
 */
export async function extractPdfTextRange(
  file: File,
  options: {
    startPage?: number;
    endPage?: number;
    maxChars?: number;
    onProgress?: (pct: number, page: number, totalPages: number) => void;
  } = {}
): Promise<PdfExtractionResult> {
  const maxChars = options.maxChars ?? 50_000;
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
    disableFontFace: true,
  });
  const doc = await loadingTask.promise;

  try {
    const totalDocPages = doc.numPages;
    const start = Math.max(1, Math.min(totalDocPages, Math.floor(options.startPage ?? 1)));
    const end = Math.max(start, Math.min(totalDocPages, Math.floor(options.endPage ?? totalDocPages)));
    const span = end - start + 1;

    // For very long textbooks, sample up to 36 evenly spaced pages across the chosen range
    // so extraction stays sub-second and covers the entire chapter/book.
    const maxPagesToRead = 36;
    const pages: number[] = [];
    let sampled = false;
    if (span <= maxPagesToRead) {
      for (let p = start; p <= end; p++) pages.push(p);
    } else {
      sampled = true;
      for (let i = 0; i < maxPagesToRead; i++) {
        const idx = start + Math.round((i * (span - 1)) / (maxPagesToRead - 1));
        if (pages[pages.length - 1] !== idx) pages.push(idx);
      }
    }

    const chunks: string[] = [];
    let charCount = 0;

    for (let i = 0; i < pages.length; i++) {
      const pageNum = pages[i];
      const page = await doc.getPage(pageNum);
      const content = await page.getTextContent();
      const text = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      page.cleanup();

      if (text.length > 0) {
        const formatted = `[Page ${pageNum}] ${text}`;
        const remaining = maxChars - charCount;
        if (remaining <= 0) {
          sampled = true;
          break;
        }
        const slice = formatted.length > remaining ? formatted.slice(0, remaining) : formatted;
        chunks.push(slice);
        charCount += slice.length;
      }

      options.onProgress?.(Math.round(((i + 1) / pages.length) * 100), i + 1, pages.length);
    }

    const combined = chunks.join('\n\n');
    const wordCount = combined ? combined.split(/\s+/).length : 0;

    return {
      text: combined,
      pageCount: totalDocPages,
      extractedPages: chunks.length,
      charCount: combined.length,
      wordCount,
      sampled,
    };
  } finally {
    await loadingTask.destroy();
  }
}
