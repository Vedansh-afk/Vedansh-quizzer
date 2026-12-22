import { useEffect, useMemo, useRef, useState } from 'react';
import { Award, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion, SubjectId } from '../types';
import { SUBJECT_MAP } from '../data/subjects';
import { formatDuration, scoreQuiz } from '../utils/quizLogic';
import { sfx } from '../utils/sfx';
import { ConfettiBurst } from './ConfettiBurst';

interface MockTestRunnerProps {
  title: string;
  subtitle?: string;
  questions: QuizQuestion[];
  accentHex?: string;
  timeLimitSec?: number;
  onReviseSubject?: (subjectId: SubjectId) => void;
  onComplete: (result: { score: number; total: number; percentage: number; durationSec: number }) => void;
}

export function MockTestRunner({
  title,
  subtitle,
  questions,
  accentHex = '#0284C7',
  timeLimitSec,
  onReviseSubject,
  onComplete,
}: MockTestRunnerProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const submittedRef = useRef(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setSeconds(0);
    setTimedOut(false);
    submittedRef.current = false;
  }, [title, questions]);

  const handleSubmit = (autoTimeout = false) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const scored = scoreQuiz(questions, answers);
    setSubmitted(true);
    setTimedOut(autoTimeout);
    if (scored.percentage >= 75) {
      sfx.playFanfare();
      setCelebrate(true);
    } else if (scored.percentage >= 50) {
      sfx.playMastered();
    } else {
      sfx.playWrong();
    }
    onComplete({
      score: scored.score,
      total: scored.total,
      percentage: scored.percentage,
      durationSec: autoTimeout && timeLimitSec ? timeLimitSec : seconds,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (submitted) return;
    const t = window.setInterval(() => {
      setSeconds((s) => {
        const next = s + 1;
        if (timeLimitSec && next >= timeLimitSec && !submittedRef.current) {
          window.setTimeout(() => handleSubmit(true), 0);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, timeLimitSec, questions, answers]);

  const answeredCount = Object.keys(answers).length;
  const remainingSec = timeLimitSec ? Math.max(0, timeLimitSec - seconds) : null;
  const result = submitted ? scoreQuiz(questions, answers) : null;

  const subjectBreakdown = useMemo(() => {
    if (!submitted) return [];
    const buckets = new Map<SubjectId, { subjectId: SubjectId; correct: number; total: number }>();
    for (const q of questions) {
      if (!q.subjectId) continue;
      const entry = buckets.get(q.subjectId) ?? { subjectId: q.subjectId, correct: 0, total: 0 };
      entry.total += 1;
      if (answers[q.id] === q.correctIndex) entry.correct += 1;
      buckets.set(q.subjectId, entry);
    }
    if (buckets.size < 2) return [];
    return Array.from(buckets.values()).map((b) => ({
      ...b,
      pct: Math.round((b.correct / b.total) * 100),
    }));
  }, [submitted, questions, answers]);

  const handleSelect = (qId: string, optionIdx: number) => {
    if (submitted) return;
    sfx.playSelect();
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    setSeconds(0);
    setTimedOut(false);
    submittedRef.current = false;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-up">
      <ConfettiBurst active={celebrate} onDone={() => setCelebrate(false)} />
      {/* Header strip */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-display font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {subtitle ?? `${questions.length} multiple-choice questions`}
          </p>
        </div>

        <div className="flex items-center gap-5 text-sm font-mono tabular-nums">
          <div className="text-slate-600">
            Answered: <span className="font-semibold text-slate-900">{answeredCount}/{questions.length}</span>
          </div>
          <div
            className={`inline-flex items-center gap-1.5 ${
              remainingSec !== null && remainingSec <= 30 && !submitted
                ? 'text-rose-600 font-bold'
                : 'text-slate-700'
            }`}
          >
            <Clock className="w-4 h-4 opacity-70" />
            <span>
              {remainingSec !== null ? `${formatDuration(remainingSec)} left` : formatDuration(seconds)}
            </span>
          </div>
        </div>
      </div>

      {/* Results Banner */}
      {result && (
        <div
          className="rounded-2xl border p-6 sm:p-8 space-y-5"
          style={{
            backgroundColor: result.percentage >= 75 ? '#ECFDF5' : result.percentage >= 50 ? '#FFFBEB' : '#FEF2F2',
            borderColor: result.percentage >= 75 ? '#A7F3D0' : result.percentage >= 50 ? '#FDE68A' : '#FECACA',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                <Award
                  className={`w-7 h-7 ${
                    result.percentage >= 75
                      ? 'text-emerald-600'
                      : result.percentage >= 50
                        ? 'text-amber-600'
                        : 'text-rose-600'
                  }`}
                />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-600">
                  {result.gradeLabel}{timedOut ? ' · Time’s up!' : ''}
                </div>
                <div className="text-3xl font-display font-bold text-slate-900 tabular-nums">
                  {result.score} / {result.total} ({result.percentage}%)
                </div>
                <div className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  Finished in {formatDuration(seconds)} · Saved to your profile
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Retake Test
            </button>
          </div>

          {/* Subject-by-Subject Breakdown for Mixed Quizzes */}
          {subjectBreakdown.length > 0 && (
            <div className="pt-4 border-t border-black/10 space-y-2.5">
              <div className="text-xs font-semibold text-slate-700">Subject Breakdown</div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {subjectBreakdown.map((item) => {
                  const subj = SUBJECT_MAP[item.subjectId];
                  return (
                    <div
                      key={item.subjectId}
                      className="bg-white/90 rounded-xl border border-slate-200/80 p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-900">{subj.name}</span>
                        <span className="font-mono font-semibold text-slate-700 tabular-nums">
                          {item.correct}/{item.total} ({item.pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${item.pct}%`, backgroundColor: subj.accentHex }}
                        />
                      </div>
                      {onReviseSubject && item.pct < 75 && (
                        <button
                          type="button"
                          onClick={() => onReviseSubject(item.subjectId)}
                          className="text-[11px] font-semibold text-[#0284C7] hover:underline cursor-pointer"
                        >
                          Revise {subj.name} →
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Question List */}
      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isCorrect = submitted && picked === q.correctIndex;
          const subj = q.subjectId ? SUBJECT_MAP[q.subjectId] : null;
          return (
            <article
              key={q.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-4"
            >
              <div className="space-y-1.5">
                {subj && (
                  <div className="flex items-center gap-2 text-[11px] font-semibold" style={{ color: subj.accentHex }}>
                    <span>{subj.name}{q.chapterLabel ? ` · ${q.chapterLabel}` : ''}</span>
                  </div>
                )}
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-base font-medium text-slate-900 leading-relaxed">
                    <span className="font-mono text-sm font-semibold text-slate-400 mr-2 tabular-nums">
                      {String(qIdx + 1).padStart(2, '0')}.
                    </span>
                    {q.question}
                  </h4>
                  {submitted && (
                    isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                        <XCircle className="w-4 h-4" /> Review
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRightOpt = submitted && optIdx === q.correctIndex;
                  const isWrongPicked = submitted && isPicked && optIdx !== q.correctIndex;

                  let styleClass = 'border-slate-200 bg-slate-50/50 text-slate-800 hover:bg-slate-50';
                  if (isRightOpt) styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                  else if (isWrongPicked) styleClass = 'border-rose-400 bg-rose-50 text-rose-900';
                  else if (isPicked) styleClass = 'border-[#0284C7] bg-sky-50 text-sky-900 font-semibold';

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`text-left px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span className="font-mono text-xs text-slate-500 mr-2">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 px-4 py-3 text-xs sm:text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Explanation: </span>
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Submit Action */}
      {!submitted && (
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500">
            {answeredCount < questions.length
              ? `${questions.length - answeredCount} question(s) unanswered — you can still submit anytime.`
              : 'All questions answered! Ready to check your score.'}
          </p>
          <button
            type="button"
            onClick={() => handleSubmit(false)}
            className="px-6 py-3 rounded-xl text-white text-sm font-semibold shadow-sm hover:opacity-95 cursor-pointer"
            style={{ backgroundColor: accentHex }}
          >
            Submit &amp; See Score
          </button>
        </div>
      )}
    </div>
  );
}
