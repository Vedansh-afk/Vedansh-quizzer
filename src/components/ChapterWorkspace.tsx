import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  Layers,
  Loader2,
  Presentation,
  Printer,
  Sparkles,
} from 'lucide-react';
import type { ChapterData, SubjectInfo } from '../types';
import { sfx } from '../utils/sfx';
import { AnimatedDiagramSandbox } from './AnimatedDiagrams';
import { ConfettiBurst } from './ConfettiBurst';
import { FlashcardDeck } from './FlashcardDeck';
import { MockTestRunner } from './MockTestRunner';
import { SlideDeckViewer } from './SlideDeckViewer';

type ChapterTab = 'notes' | 'slides' | 'flashcards' | 'quiz';

interface ChapterWorkspaceProps {
  chapter: ChapterData;
  subject: SubjectInfo;
  isRead: boolean;
  masteredIds: string[];
  onBackToSubject: () => void;
  onToggleRead: (chapterId: string) => void;
  onToggleFlashcardMastered: (chapterId: string, cardId: string) => void;
  onRecordQuizScore: (result: { score: number; total: number; percentage: number; durationSec: number }) => void;
  onOpenDiagramLab: () => void;
  prevChapter?: ChapterData | null;
  nextChapter?: ChapterData | null;
  onSelectChapter?: (chapterId: string) => void;
}

export function ChapterWorkspace({
  chapter,
  subject,
  isRead,
  masteredIds,
  onBackToSubject,
  onToggleRead,
  onToggleFlashcardMastered,
  onRecordQuizScore,
  onOpenDiagramLab,
  prevChapter = null,
  nextChapter = null,
  onSelectChapter,
}: ChapterWorkspaceProps) {
  const [tab, setTab] = useState<ChapterTab>('notes');
  const [celebrate, setCelebrate] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');

  const noteTextClass =
    fontSize === 'sm'
      ? 'text-[14px] leading-relaxed'
      : fontSize === 'lg'
        ? 'text-[17px] leading-loose'
        : 'text-[15px] leading-relaxed';

  // Optional AI Deep Study Helper (uses pooled server Gemini APIs)
  const [aiBonus, setAiBonus] = useState<{ label: string; text: string } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  useEffect(() => {
    setTab('notes');
    setAiBonus(null);
    setAiError(null);
    setReadProgress(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter.id]);

  useEffect(() => {
    if (tab !== 'notes') {
      setReadProgress(0);
      return;
    }
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [tab, chapter.id]);

  const handleDownloadNotes = () => {
    sfx.playPop();
    const lines: string[] = [
      `vedansh quizzerr — NCERT Class 7 ${subject.name} (${subject.textbook})`,
      `Chapter ${chapter.chapterNumber}: ${chapter.title}`,
      `${chapter.shortDesc}`,
      '',
      ...chapter.notes.flatMap((sec, i) => [
        `${i + 1}. ${sec.heading}`,
        ...sec.points.map((p) => `   • ${p}`),
        ...(sec.formulaOrQuote ? [`   Key Rule: ${sec.formulaOrQuote}`] : []),
        '',
      ]),
      'Key Terms:',
      ...chapter.keyTerms.map((k) => `   • ${k.term}: ${k.definition}`),
      '',
      `Exam Tip: ${chapter.examTip}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${subject.id}-ch${chapter.chapterNumber}-notes.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAskAiHelper = async (focus: 'examples' | 'mnemonics' | 'qa', label: string) => {
    sfx.playTap();
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai/expand-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectName: subject.name,
          chapterTitle: chapter.title,
          existingSummary: chapter.shortDesc,
          focus,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.error || 'Could not load extra AI notes.');
      }
      sfx.playMastered();
      setAiBonus({ label, text: payload.content });
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Unable to reach AI helper.');
    } finally {
      setAiLoading(false);
    }
  };

  const tabs: Array<{ id: ChapterTab; label: string; icon: typeof BookOpen }> = [
    { id: 'notes', label: `Long Notes (${chapter.notes.length})`, icon: BookOpen },
    { id: 'slides', label: `Slides (${chapter.slides.length})`, icon: Presentation },
    { id: 'flashcards', label: `Flashcards (${chapter.flashcards.length})`, icon: Layers },
    { id: 'quiz', label: 'Mock Test (10 Qs)', icon: ClipboardCheck },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      <ConfettiBurst active={celebrate} onDone={() => setCelebrate(false)} />

      {/* Subtle reading progress indicator */}
      {tab === 'notes' && (
        <div
          aria-hidden="true"
          className="fixed top-16 left-0 right-0 h-1 bg-transparent z-30 pointer-events-none"
        >
          <div
            className="h-full transition-all duration-150"
            style={{ width: `${readProgress}%`, backgroundColor: subject.accentHex }}
          />
        </div>
      )}

      {/* Header */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => { sfx.playTap(); onBackToSubject(); }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to {subject.name} ({subject.textbook})
        </button>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-500 flex items-center gap-2 flex-wrap">
              <span>{subject.name}</span>
              <span aria-hidden="true">·</span>
              <span>Chapter {chapter.chapterNumber}</span>
              {chapter.unitLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{chapter.unitLabel}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{chapter.readTimeMin} min detailed read</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900">
              {chapter.title}
            </h1>
            <p className="text-slate-600 max-w-2xl">{chapter.shortDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadNotes}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="w-4 h-4" /> Download Notes
            </button>
            <button
              type="button"
              onClick={() => { sfx.playTap(); window.print(); }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print
            </button>
            <button
              type="button"
              onClick={() => {
                if (!isRead) {
                  sfx.playMastered();
                  setCelebrate(true);
                } else {
                  sfx.playTap();
                }
                onToggleRead(chapter.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer shrink-0 ${
                isRead
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className={`w-4 h-4 ${isRead ? 'text-emerald-600' : 'text-slate-400'}`} />
              {isRead ? 'Marked Complete' : 'Mark Complete'}
            </button>
          </div>
        </div>

        {/* Segmented Tabs */}
        <div
          className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-200/70"
          role="tablist"
          aria-label="Chapter study modes"
        >
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => { sfx.playTap(); setTab(item.id); }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {tab === 'notes' && (
        <div className="space-y-8 animate-fade-up">
          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6 items-start">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="text-xs font-medium text-slate-500 tabular-nums">
                  {chapter.notes.length} detailed study sections · ~{chapter.readTimeMin} min read
                </div>
                <div
                  className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-200/70"
                  role="group"
                  aria-label="Reading text size"
                >
                  {(
                    [
                      { id: 'sm', label: 'A-' },
                      { id: 'md', label: 'A' },
                      { id: 'lg', label: 'A+' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => { sfx.playTap(); setFontSize(opt.id); }}
                      aria-pressed={fontSize === opt.id}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        fontSize === opt.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {chapter.notes.map((section, idx) => (
                <section
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-3 card-lift"
                >
                  <h2 className="text-xl font-display font-semibold text-slate-900">
                    {idx + 1}. {section.heading}
                  </h2>
                  <ul className={`space-y-2.5 text-slate-700 ${noteTextClass}`}>
                    {section.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: subject.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  {section.formulaOrQuote && (
                    <div
                      className="mt-3 rounded-xl px-4 py-3 font-mono text-sm font-medium text-slate-900"
                      style={{ backgroundColor: subject.softBg }}
                    >
                      {section.formulaOrQuote}
                    </div>
                  )}
                </section>
              ))}

              {/* AI Deep Study Helper */}
              <section className="bg-sky-50/60 rounded-2xl border border-sky-200/80 p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-display font-semibold text-slate-900 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#0284C7]" /> Need Even Deeper Notes?
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Generate bonus worked examples, memory tricks, or short-answer exam Q&amp;As using the pooled Gemini APIs.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={() => handleAskAiHelper('examples', 'Bonus Worked Examples')}
                    className="px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-xs font-semibold text-sky-900 hover:bg-sky-100/70 disabled:opacity-60 cursor-pointer"
                  >
                    + Worked Examples
                  </button>
                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={() => handleAskAiHelper('mnemonics', 'Memory Tricks & Mnemonics')}
                    className="px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-xs font-semibold text-sky-900 hover:bg-sky-100/70 disabled:opacity-60 cursor-pointer"
                  >
                    + Memory Tricks
                  </button>
                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={() => handleAskAiHelper('qa', 'Exam Short-Answer Q&As')}
                    className="px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-xs font-semibold text-sky-900 hover:bg-sky-100/70 disabled:opacity-60 cursor-pointer"
                  >
                    + Likely Exam Q&amp;As
                  </button>
                </div>
                {aiLoading && (
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-800">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Expanding notes with pooled AI keys…
                  </div>
                )}
                {aiError && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3">
                    {aiError}
                  </p>
                )}
                {aiBonus && (
                  <div className="bg-white rounded-xl border border-sky-200/80 p-4 space-y-1.5 animate-pop-in">
                    <div className="text-xs font-semibold text-[#0284C7]">{aiBonus.label}</div>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                      {aiBonus.text}
                    </pre>
                  </div>
                )}
              </section>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-3.5">
                <h3 className="text-base font-display font-semibold text-slate-900">Key Terms</h3>
                <dl className="space-y-3">
                  {chapter.keyTerms.map((item, i) => (
                    <div key={i} className="pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                      <dt className="text-sm font-semibold text-slate-900">{item.term}</dt>
                      <dd className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {item.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-amber-50 rounded-2xl border border-amber-200/80 p-5 space-y-1.5">
                <div className="text-xs font-semibold text-amber-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Exam Tip
                </div>
                <p className="text-sm text-amber-950 leading-relaxed">{chapter.examTip}</p>
              </div>

              <button
                type="button"
                onClick={() => { sfx.playPop(); setTab('quiz'); }}
                className="w-full py-3 px-4 rounded-xl text-white text-sm font-semibold shadow-sm hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: subject.accentHex }}
              >
                Take 10-Question Mock Test
              </button>
            </aside>
          </div>

          {chapter.diagramId && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-display font-semibold text-slate-900">
                  Interactive Chapter Diagram
                </h3>
                <button
                  type="button"
                  onClick={() => { sfx.playTap(); onOpenDiagramLab(); }}
                  className="text-sm font-semibold text-[#0284C7] hover:underline cursor-pointer"
                >
                  Open all 10 animated labs →
                </button>
              </div>
              <AnimatedDiagramSandbox initialId={chapter.diagramId} compact />
            </div>
          )}
        </div>
      )}

      {tab === 'slides' && (
        <div className="animate-fade-up">
          <SlideDeckViewer
            chapter={chapter}
            subjectName={subject.name}
            accentHex={subject.accentHex}
          />
        </div>
      )}

      {tab === 'flashcards' && (
        <div className="animate-fade-up">
          <FlashcardDeck
            cards={chapter.flashcards}
            masteredIds={masteredIds}
            onToggleMastered={(cardId) => onToggleFlashcardMastered(chapter.id, cardId)}
            accentHex={subject.accentHex}
          />
        </div>
      )}

      {tab === 'quiz' && (
        <MockTestRunner
          title={`Ch ${chapter.chapterNumber}: ${chapter.title} — Mock Test`}
          subtitle={`${subject.name} · ${subject.textbook} · 10 NCERT Questions`}
          questions={chapter.questions}
          accentHex={subject.accentHex}
          onComplete={onRecordQuizScore}
        />
      )}

      {(prevChapter || nextChapter) && onSelectChapter && (
        <nav
          aria-label="Adjacent chapter navigation"
          className="pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {prevChapter ? (
            <button
              type="button"
              onClick={() => { sfx.playTap(); onSelectChapter(prevChapter.id); }}
              className="group flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-xs text-left transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-slate-700 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-slate-500">Previous Chapter</div>
                <div className="text-sm font-semibold text-slate-900 truncate">
                  Ch {prevChapter.chapterNumber}: {prevChapter.title}
                </div>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextChapter && (
            <button
              type="button"
              onClick={() => { sfx.playTap(); onSelectChapter(nextChapter.id); }}
              className="group flex items-center justify-end gap-3 p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-xs text-right transition-all cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-slate-500">Next Chapter</div>
                <div className="text-sm font-semibold text-slate-900 truncate">
                  Ch {nextChapter.chapterNumber}: {nextChapter.title}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-slate-700 shrink-0" />
            </button>
          )}
        </nav>
      )}
    </div>
  );
}
