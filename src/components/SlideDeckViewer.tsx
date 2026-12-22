import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  MessageSquareText,
  Minimize2,
  Pause,
  Play,
  Printer,
  Volume2,
} from 'lucide-react';
import type { ChapterData } from '../types';
import { sfx } from '../utils/sfx';

type SlideTheme = 'light' | 'paper' | 'tint' | 'board';

interface SlideDeckViewerProps {
  chapter: ChapterData;
  subjectName: string;
  accentHex: string;
}

const AUTO_PLAY_MS = 6000;

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function SlideDeckViewer({
  chapter,
  subjectName,
  accentHex,
}: SlideDeckViewerProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [presenterMode, setPresenterMode] = useState(false);
  const [theme, setTheme] = useState<SlideTheme>('light');
  const [showNotes, setShowNotes] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);

  const totalSlides = chapter.slides.length;

  useEffect(() => {
    setSlideIdx(0);
    setPresenterMode(false);
    setAutoPlay(false);
  }, [chapter.id]);

  useEffect(() => {
    if (!autoPlay || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => {
        if (prev >= totalSlides - 1) {
          setAutoPlay(false);
          return prev;
        }
        return prev + 1;
      });
    }, AUTO_PLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoPlay, totalSlides]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        setAutoPlay(false);
        setSlideIdx((i) => Math.min(totalSlides - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setAutoPlay(false);
        setSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape') {
        setPresenterMode(false);
        setAutoPlay(false);
      } else if (e.key === ' ' && presenterMode) {
        e.preventDefault();
        setAutoPlay((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [totalSlides, presenterMode]);

  const slide = chapter.slides[slideIdx];
  if (!slide) return null;

  const isBoard = theme === 'board';

  const surfaceStyle =
    theme === 'tint'
      ? { backgroundColor: `${accentHex}0D`, borderColor: `${accentHex}33` }
      : undefined;

  const surfaceClass =
    theme === 'board'
      ? 'bg-slate-900 border-slate-700 text-slate-50'
      : theme === 'paper'
        ? 'bg-[#FFFBF2] border-amber-200/80 text-slate-900'
        : theme === 'tint'
          ? 'text-slate-900'
          : 'bg-white border-slate-200 text-slate-900';

  const handleSpeakSlide = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const text = `${slide.title}. ${slide.bullets.join('. ')}. Key takeaway: ${slide.keyTakeaway}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = /[\u0900-\u097F]/.test(text) ? 'hi-IN' : 'en-IN';
    utter.rate = 0.96;
    window.speechSynthesis.speak(utter);
  };

  const handleDownloadOfflineDeck = () => {
    sfx.playPop();
    const safeTitle = escapeHtml(`${subjectName} — Ch ${chapter.chapterNumber}: ${chapter.title}`);
    const slidesJson = JSON.stringify(chapter.slides).replaceAll('<', '\\u003c');
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${safeTitle} — Slides</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #f1f5f9; color: #0f172a; display: flex; flex-direction: column; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    .deck { width: 100%; max-width: 960px; background: #fff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(15,23,42,.08); overflow: hidden; }
    .bar { height: 6px; background: ${escapeHtml(accentHex)}; }
    .inner { padding: 40px; min-height: 440px; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; }
    .meta { display: flex; justify-content: space-between; font-size: 13px; color: #64748b; }
    h1 { font-size: 32px; margin: 0 0 16px; line-height: 1.2; }
    ul { margin: 0; padding-left: 22px; font-size: 18px; line-height: 1.65; color: #334155; }
    li { margin-bottom: 10px; }
    .takeaway { padding: 14px 18px; border-radius: 12px; background: ${escapeHtml(accentHex)}18; font-weight: 600; font-size: 15px; }
    .note { margin-top: 14px; font-size: 13px; color: #475569; background: #f8fafc; padding: 12px 16px; border-radius: 10px; border: 1px solid #e2e8f0; }
    .controls { margin-top: 18px; display: flex; gap: 12px; align-items: center; }
    button { padding: 10px 18px; border-radius: 10px; border: 1px solid #cbd5e1; background: #fff; font-weight: 600; cursor: pointer; }
    button.primary { background: ${escapeHtml(accentHex)}; color: #fff; border-color: transparent; }
    button:disabled { opacity: .4; cursor: not-allowed; }
  </style>
</head>
<body>
  <div class="deck">
    <div class="bar"></div>
    <div class="inner">
      <div class="meta"><span>${safeTitle}</span><span id="counter"></span></div>
      <div>
        <h1 id="title"></h1>
        <ul id="bullets"></ul>
      </div>
      <div>
        <div class="takeaway" id="takeaway"></div>
        <div class="note" id="note"></div>
      </div>
    </div>
  </div>
  <div class="controls">
    <button id="prev">← Previous</button>
    <span style="font-size:13px;color:#64748b">Use ← / → arrow keys</span>
    <button id="next" class="primary">Next →</button>
  </div>
  <script>
    const slides = ${slidesJson};
    let idx = 0;
    function render() {
      const s = slides[idx];
      document.getElementById('counter').textContent = 'Slide ' + (idx + 1) + ' / ' + slides.length;
      document.getElementById('title').textContent = s.title;
      const ul = document.getElementById('bullets');
      ul.innerHTML = '';
      s.bullets.forEach(b => { const li = document.createElement('li'); li.textContent = b; ul.appendChild(li); });
      document.getElementById('takeaway').textContent = 'Key Takeaway: ' + s.keyTakeaway;
      const noteEl = document.getElementById('note');
      noteEl.textContent = s.speakerNote ? 'Speaker Note: ' + s.speakerNote : '';
      noteEl.style.display = s.speakerNote ? 'block' : 'none';
      document.getElementById('prev').disabled = idx === 0;
      document.getElementById('next').disabled = idx === slides.length - 1;
    }
    document.getElementById('prev').onclick = () => { if (idx > 0) { idx--; render(); } };
    document.getElementById('next').onclick = () => { if (idx < slides.length - 1) { idx++; render(); } };
    window.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' && idx < slides.length - 1) { idx++; render(); }
      if (e.key === 'ArrowLeft' && idx > 0) { idx--; render(); }
    });
    render();
  </script>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${chapter.id}-inbuilt-slides.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const progressPct = Math.round(((slideIdx + 1) / totalSlides) * 100);

  const slideCanvas = (
    <div
      style={surfaceStyle}
      className={`rounded-2xl border shadow-sm overflow-hidden flex flex-col justify-between p-6 sm:p-10 relative transition-colors ${surfaceClass} ${
        presenterMode
          ? 'w-full max-w-5xl min-h-[70vh] shadow-2xl'
          : 'min-h-[340px] sm:min-h-[410px]'
      }`}
    >
      {/* Top progress strip */}
      <div
        className={`absolute top-0 left-0 right-0 h-1.5 ${isBoard ? 'bg-slate-800' : 'bg-slate-100'}`}
        aria-hidden="true"
      >
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${progressPct}%`, backgroundColor: accentHex }}
        />
      </div>

      {/* Header bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 text-xs font-medium pt-1 ${
          isBoard ? 'text-slate-300' : 'text-slate-500'
        }`}
      >
        <span className="truncate">
          {subjectName} · Ch {chapter.chapterNumber}: {chapter.title}
        </span>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              sfx.playTap();
              if (slideIdx >= totalSlides - 1) setSlideIdx(0);
              setAutoPlay((p) => !p);
            }}
            className={`inline-flex items-center gap-1 cursor-pointer ${
              isBoard ? 'text-slate-200 hover:text-white' : 'text-slate-600 hover:text-[#0284C7]'
            }`}
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{autoPlay ? 'Pause' : 'Auto'}</span>
          </button>
          <button
            type="button"
            onClick={handleSpeakSlide}
            aria-label="Read slide aloud"
            className={`inline-flex items-center gap-1 cursor-pointer ${
              isBoard ? 'text-slate-200 hover:text-white' : 'text-slate-600 hover:text-[#0284C7]'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span className="hidden sm:inline">Read</span>
          </button>
          <button
            type="button"
            onClick={() => { sfx.playTap(); setPresenterMode((p) => !p); }}
            aria-label={presenterMode ? 'Exit fullscreen presenter mode' : 'Enter fullscreen presenter mode'}
            className={`inline-flex items-center gap-1 cursor-pointer ${
              isBoard ? 'text-slate-200 hover:text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {presenterMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{presenterMode ? 'Exit' : 'Present'}</span>
          </button>
          <span className="font-mono tabular-nums">
            Slide {slideIdx + 1} / {totalSlides}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="my-auto py-5 space-y-5 animate-fade-up" key={`${chapter.id}-${slideIdx}`}>
        <h3
          className={`text-2xl sm:text-4xl font-display font-bold tracking-tight leading-tight ${
            isBoard ? 'text-white' : 'text-slate-900'
          }`}
        >
          {slide.title}
        </h3>
        <ul
          className={`space-y-3 text-base sm:text-lg leading-relaxed ${
            isBoard ? 'text-slate-200' : 'text-slate-700'
          }`}
        >
          {slide.bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="mt-2.5 w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: accentHex }}
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Key takeaway */}
      <div
        className={`rounded-xl px-5 py-3.5 text-sm sm:text-base font-semibold ${
          isBoard ? 'text-white bg-white/10' : 'text-slate-900'
        }`}
        style={isBoard ? undefined : { backgroundColor: `${accentHex}16` }}
      >
        Key Takeaway: {slide.keyTakeaway}
      </div>
    </div>
  );

  if (presenterMode) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8 gap-5">
        {slideCanvas}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            disabled={slideIdx === 0}
            onClick={() => { sfx.playTap(); setAutoPlay(false); setSlideIdx((i) => Math.max(0, i - 1)); }}
            className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/20 disabled:opacity-40 cursor-pointer"
          >
            ← Prev
          </button>
          <span className="text-xs font-mono text-slate-300 tabular-nums">
            ← / → arrows · Space auto-play · Esc exit
          </span>
          <button
            type="button"
            disabled={slideIdx === totalSlides - 1}
            onClick={() => { sfx.playTap(); setAutoPlay(false); setSlideIdx((i) => Math.min(totalSlides - 1, i + 1)); }}
            className="px-4 py-2 rounded-xl bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            Next →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Compact Toolbar: Themes + Speaker Notes + Offline Export */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70" role="group" aria-label="Slide theme">
          {(
            [
              { id: 'light', label: 'Light' },
              { id: 'paper', label: 'Paper' },
              { id: 'tint', label: 'Tint' },
              { id: 'board', label: 'Board' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => { sfx.playTap(); setTheme(opt.id); }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                theme === opt.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => { sfx.playTap(); setShowNotes((v) => !v); }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
              showNotes
                ? 'bg-sky-50 border-sky-200 text-sky-900'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <MessageSquareText className="w-3.5 h-3.5" /> Speaker Notes
          </button>
          <button
            type="button"
            onClick={() => { sfx.playTap(); window.print(); }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print
          </button>
          <button
            type="button"
            onClick={handleDownloadOfflineDeck}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
            style={{ backgroundColor: accentHex }}
          >
            <Download className="w-3.5 h-3.5" /> Download Deck (.html)
          </button>
        </div>
      </div>

      {slideCanvas}

      {/* Speaker Notes Panel */}
      {showNotes && slide.speakerNote && (
        <div className="rounded-xl bg-slate-50 border border-slate-200/90 px-5 py-3.5 space-y-1">
          <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
            <MessageSquareText className="w-3.5 h-3.5" /> Inbuilt Speaker Note
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{slide.speakerNote}</p>
        </div>
      )}

      {/* Thumbnail Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {chapter.slides.map((s, i) => (
          <button
            key={i}
            type="button"
            onClick={() => { sfx.playTap(); setAutoPlay(false); setSlideIdx(i); }}
            className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
              i === slideIdx
                ? 'bg-sky-50 border-[#0284C7] shadow-xs'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-[11px] font-mono text-slate-500">Slide {i + 1}</div>
            <div className="text-xs font-semibold text-slate-900 line-clamp-2 mt-0.5">{s.title}</div>
          </button>
        ))}
      </div>

      {/* Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="button"
          onClick={() => { sfx.playTap(); setAutoPlay(false); setSlideIdx((i) => Math.max(0, i - 1)); }}
          disabled={slideIdx === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" /> Previous Slide
        </button>

        <span className="text-xs text-slate-500 hidden sm:inline">
          Built-in offline deck · Use ← / → arrow keys
        </span>

        <button
          type="button"
          onClick={() => { sfx.playTap(); setAutoPlay(false); setSlideIdx((i) => Math.min(totalSlides - 1, i + 1)); }}
          disabled={slideIdx === totalSlides - 1}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-95 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          style={{ backgroundColor: accentHex }}
        >
          Next Slide <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
