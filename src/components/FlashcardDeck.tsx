import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Grid3X3, RotateCcw, Shuffle, Volume2 } from 'lucide-react';
import type { FlashcardItem } from '../types';
import { sfx } from '../utils/sfx';

type CardFilter = 'all' | 'practice' | 'mastered';

interface FlashcardDeckProps {
  cards: FlashcardItem[];
  masteredIds: string[];
  onToggleMastered: (cardId: string) => void;
  accentHex: string;
}

export function FlashcardDeck({
  cards,
  masteredIds,
  onToggleMastered,
  accentHex,
}: FlashcardDeckProps) {
  const [filter, setFilter] = useState<CardFilter>('all');
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  const orderedCards = useMemo(() => {
    const base = shuffledIds
      ? shuffledIds.map((id) => cards.find((c) => c.id === id)).filter((c): c is FlashcardItem => Boolean(c))
      : cards;
    if (filter === 'mastered') return base.filter((c) => masteredIds.includes(c.id));
    if (filter === 'practice') return base.filter((c) => !masteredIds.includes(c.id));
    return base;
  }, [cards, shuffledIds, filter, masteredIds]);

  useEffect(() => {
    setShuffledIds(null);
    setFilter('all');
    setIndex(0);
    setFlipped(false);
    setShowGrid(false);
  }, [cards]);

  useEffect(() => {
    if (index >= orderedCards.length) {
      setIndex(Math.max(0, orderedCards.length - 1));
    }
  }, [orderedCards.length, index]);

  const card = orderedCards[index];
  const isMastered = card ? masteredIds.includes(card.id) : false;
  const masteredCount = cards.filter((c) => masteredIds.includes(c.id)).length;
  const masteryPct = cards.length > 0 ? Math.round((masteredCount / cards.length) * 100) : 0;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || orderedCards.length === 0) return;
      if (e.key === 'ArrowRight') {
        setFlipped(false);
        setIndex((i) => (i + 1) % orderedCards.length);
      } else if (e.key === 'ArrowLeft') {
        setFlipped(false);
        setIndex((i) => (i - 1 + orderedCards.length) % orderedCards.length);
      } else if (e.key === ' ') {
        e.preventDefault();
        sfx.playFlip();
        setFlipped((f) => !f);
      } else if (e.key.toLowerCase() === 'm' && card) {
        if (!masteredIds.includes(card.id)) sfx.playMastered();
        else sfx.playTap();
        onToggleMastered(card.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [orderedCards.length, card, masteredIds, onToggleMastered]);

  const handleShuffle = () => {
    const ids = cards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    sfx.playFlip();
    setShuffledIds(ids);
    setIndex(0);
    setFlipped(false);
  };

  const handleSpeak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const hasDevanagari = /[\u0900-\u097F]/.test(text);
    utter.lang = hasDevanagari ? 'hi-IN' : 'en-IN';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70">
          {([
            ['all', `All (${cards.length})`],
            ['practice', `Need Practice (${cards.length - masteredCount})`],
            ['mastered', `Mastered (${masteredCount})`],
          ] as Array<[CardFilter, string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => { sfx.playTap(); setFilter(id); setIndex(0); setFlipped(false); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                filter === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { sfx.playTap(); setShowGrid((g) => !g); }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Grid3X3 className="w-3.5 h-3.5" /> {showGrid ? 'Card View' : 'Deck Map'}
          </button>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> Shuffle
          </button>
          <button
            type="button"
            onClick={() => { setShuffledIds(null); setIndex(0); setFlipped(false); }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Mastery Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
          <span>
            {orderedCards.length > 0 ? `Card ${index + 1} of ${orderedCards.length}` : '0 cards in this filter'}
          </span>
          <span className="font-semibold text-emerald-700">{masteryPct}% mastered</span>
        </div>
        <div className="h-2 bg-slate-200/80 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${masteryPct}%`,
              backgroundColor: accentHex,
            }}
          />
        </div>
      </div>

      {showGrid ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 animate-fade-up">
          {orderedCards.map((c, idx) => {
            const done = masteredIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => { setIndex(idx); setShowGrid(false); setFlipped(false); sfx.playTap(); }}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                  done
                    ? 'bg-emerald-50/70 border-emerald-200 hover:border-emerald-300'
                    : 'bg-white border-slate-200 hover:border-[#0284C7]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>#{idx + 1}</span>
                  {done && <span className="text-emerald-700 font-semibold inline-flex items-center gap-1"><Check className="w-3 h-3" /> Mastered</span>}
                </div>
                <p className="text-sm font-semibold text-slate-900 line-clamp-2">{c.front}</p>
              </button>
            );
          })}
        </div>
      ) : !card ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            {filter === 'practice' ? 'All cards in this chapter are mastered!' : 'No cards match this filter yet.'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="px-4 py-2 rounded-xl bg-[#0284C7] text-white text-sm font-semibold cursor-pointer"
          >
            Show All {cards.length} Cards
          </button>
        </div>
      ) : (
        <>
          {/* 3D Flip Card */}
          <div className="perspective-1200">
            <button
              type="button"
              onClick={() => { sfx.playFlip(); setFlipped((f) => !f); }}
              aria-label={flipped ? 'Show question side of flashcard' : 'Flip flashcard to reveal answer'}
              className="relative w-full h-76 sm:h-84 text-left transition-transform duration-500 transform-style-3d cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
              style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-2xl border border-slate-200 shadow-sm p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>Question</span>
                  <span>Space to flip · M to master</span>
                </div>
                <div className="text-xl sm:text-2xl font-display font-semibold text-slate-900 text-center leading-snug">
                  {card.front}
                </div>
                <div className="text-center text-xs text-slate-400">
                  {card.hint ? `Hint: ${card.hint}` : 'Recall the answer before flipping'}
                </div>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border p-8 flex flex-col justify-between shadow-sm"
                style={{ backgroundColor: '#F0F9FF', borderColor: `${accentHex}55` }}
              >
                <div className="flex items-center justify-between text-xs font-medium text-sky-700">
                  <span>Answer</span>
                  <span>Click to flip back</span>
                </div>
                <div className="text-lg sm:text-xl font-medium text-slate-900 text-center leading-relaxed">
                  {card.back}
                </div>
                <div className="text-center text-xs text-slate-500">
                  Press M or click Mastered once you recall this easily
                </div>
              </div>
            </button>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => { sfx.playTap(); setFlipped(false); setIndex((i) => (i - 1 + orderedCards.length) % orderedCards.length); }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSpeak(flipped ? card.back : card.front)}
                aria-label="Read flashcard aloud"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#0284C7]" /> Listen
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!isMastered) sfx.playMastered();
                  else sfx.playTap();
                  onToggleMastered(card.id);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  isMastered
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                <Check className="w-4 h-4" />
                {isMastered ? 'Mastered' : 'Mark as Mastered'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => { sfx.playTap(); setFlipped(false); setIndex((i) => (i + 1) % orderedCards.length); }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
