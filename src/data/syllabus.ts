import type { ChapterData, FlashcardItem, NoteSection, StudySlide, SubjectId } from '../types';
import { MATHS_CHAPTERS } from './chapters/maths';
import { SCIENCE_CHAPTERS } from './chapters/science';
import { SST_CHAPTERS } from './chapters/sst';
import { SST_PART2_CHAPTERS } from './chapters/sstPart2';
import { EXTRA_SUBJECT_CHAPTERS } from './chapters/extraSubjects';
import { ENGLISH_CHAPTERS } from './chapters/english';
import { HINDI_CHAPTERS } from './chapters/hindi';
import { SANSKRIT_CHAPTERS } from './chapters/sanskrit';
import { ALL_LONG_NOTES } from './longNotes';

const EXTRA_MATHS = EXTRA_SUBJECT_CHAPTERS.filter((c) => c.subjectId === 'maths');
const EXTRA_SANSKRIT = EXTRA_SUBJECT_CHAPTERS.filter((c) => c.subjectId === 'sanskrit');
const EXTRA_ENGLISH = EXTRA_SUBJECT_CHAPTERS.filter((c) => c.subjectId === 'english');

function buildBonusFlashcards(chapter: ChapterData): FlashcardItem[] {
  const existingFronts = new Set(chapter.flashcards.map((f) => f.front.toLowerCase()));
  const bonus: FlashcardItem[] = [];

  for (const [idx, item] of chapter.keyTerms.entries()) {
    const front = `Define: ${item.term}`;
    if (existingFronts.has(front.toLowerCase())) continue;
    bonus.push({
      id: `${chapter.id}-kt-${idx + 1}`,
      front,
      back: item.definition,
      hint: `Key term from Chapter ${chapter.chapterNumber}`,
    });
  }

  if (chapter.examTip) {
    bonus.push({
      id: `${chapter.id}-tip-fc`,
      front: `Exam Tip Check — ${chapter.title}`,
      back: chapter.examTip,
      hint: 'High-scoring revision reminder',
    });
  }

  return bonus;
}

function buildInbuiltSlides(chapter: ChapterData, mergedNotes: NoteSection[]): StudySlide[] {
  const topicHeadings = mergedNotes.map((sec) => sec.heading).slice(0, 4);

  const coverSlide: StudySlide = {
    title: `Ch ${chapter.chapterNumber}: ${chapter.title}`,
    bullets: [
      chapter.shortDesc,
      ...(topicHeadings.length > 0
        ? [`Inside this deck: ${topicHeadings.join(' · ')}`]
        : []),
      `Includes ${mergedNotes.length} detailed note sections, ${chapter.keyTerms.length} key terms, and 10 practice MCQs.`,
    ],
    keyTakeaway: `Quick visual overview of ${chapter.title} (${chapter.unitLabel ?? `NCERT Class 7 Chapter ${chapter.chapterNumber}`}).`,
    speakerNote: mergedNotes[0]?.points.slice(0, 2).join(' ') || chapter.shortDesc,
  };

  const conceptSlides: StudySlide[] = chapter.slides.map((slide, idx) => {
    const matchingNote = mergedNotes[idx] ?? mergedNotes[idx % Math.max(1, mergedNotes.length)];
    const fallbackNote = matchingNote
      ? [
          ...matchingNote.points.slice(0, 2),
          ...(matchingNote.formulaOrQuote ? [`Rule/Formula: ${matchingNote.formulaOrQuote}`] : []),
        ].join(' ')
      : slide.keyTakeaway;
    return {
      ...slide,
      speakerNote: slide.speakerNote || fallbackNote,
    };
  });

  const termBullets = chapter.keyTerms.slice(0, 4).map((kt) => `${kt.term}: ${kt.definition}`);
  const extraSlides: StudySlide[] = [];

  if (termBullets.length > 0) {
    extraSlides.push({
      title: `Key Terms & Definitions`,
      bullets: termBullets,
      keyTakeaway: `Master these ${chapter.keyTerms.length} NCERT vocabulary terms before attempting the mock test.`,
      speakerNote: chapter.keyTerms
        .map((kt) => `${kt.term} — ${kt.definition}`)
        .join(' | '),
    });
  }

  const checklistBullets = [
    ...topicHeadings.slice(0, 3).map((h) => `Revise: ${h}`),
    `Exam Tip: ${chapter.examTip}`,
  ];
  extraSlides.push({
    title: `Quick Exam Revision Checklist`,
    bullets: checklistBullets,
    keyTakeaway: chapter.examTip,
    speakerNote: `Once you can explain every bullet above in your own words, switch to the Flashcards or Mock Test tab to lock in full marks.`,
  });

  return [coverSlide, ...conceptSlides, ...extraSlides];
}

function enrichChapter(chapter: ChapterData): ChapterData {
  const extraNotes = ALL_LONG_NOTES[chapter.id];
  const mergedNotes = extraNotes ? [...extraNotes.sections, ...chapter.notes] : chapter.notes;
  const bonusCards = buildBonusFlashcards(chapter);
  const inbuiltSlides = buildInbuiltSlides(chapter, mergedNotes);

  return {
    ...chapter,
    readTimeMin: Math.max(chapter.readTimeMin, extraNotes?.readTimeMin ?? 12),
    notes: mergedNotes,
    slides: inbuiltSlides,
    flashcards: [...chapter.flashcards, ...bonusCards],
  };
}

const ENRICHED_MATHS = [...MATHS_CHAPTERS, ...EXTRA_MATHS].map(enrichChapter);
const ENRICHED_SCIENCE = SCIENCE_CHAPTERS.map(enrichChapter);
const ENRICHED_SST = [...SST_CHAPTERS, ...SST_PART2_CHAPTERS].map(enrichChapter);
const ENRICHED_SANSKRIT = [...SANSKRIT_CHAPTERS, ...EXTRA_SANSKRIT].map(enrichChapter);
const ENRICHED_ENGLISH = [...ENGLISH_CHAPTERS, ...EXTRA_ENGLISH].map(enrichChapter);
const ENRICHED_HINDI = HINDI_CHAPTERS.map(enrichChapter);

export const ALL_CHAPTERS: ChapterData[] = [
  ...ENRICHED_MATHS,
  ...ENRICHED_SCIENCE,
  ...ENRICHED_SST,
  ...ENRICHED_SANSKRIT,
  ...ENRICHED_ENGLISH,
  ...ENRICHED_HINDI,
];

export const CHAPTERS_BY_SUBJECT: Record<SubjectId, ChapterData[]> = {
  maths: ENRICHED_MATHS,
  science: ENRICHED_SCIENCE,
  sst: ENRICHED_SST,
  sanskrit: ENRICHED_SANSKRIT,
  english: ENRICHED_ENGLISH,
  hindi: ENRICHED_HINDI,
};

export function findChapterById(id: string): ChapterData | undefined {
  return ALL_CHAPTERS.find((c) => c.id === id);
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ALL_SUBJECT_IDS: SubjectId[] = ['maths', 'science', 'sst', 'sanskrit', 'english', 'hindi'];

export function buildCustomMixQuizQuestions(subjectIds: SubjectId[], count = 12) {
  const activeSubjects = subjectIds.length > 0 ? subjectIds : ALL_SUBJECT_IDS;
  const poolsBySubject = activeSubjects.map((sid) =>
    shuffleArray(
      CHAPTERS_BY_SUBJECT[sid].flatMap((c) =>
        c.questions.map((q) => ({
          ...q,
          id: `${c.id}-${q.id}`,
          subjectId: sid,
          chapterLabel: `Ch ${c.chapterNumber}`,
        }))
      )
    )
  );

  // Round-robin pick so every selected subject is represented fairly
  const picked: ReturnType<typeof shuffleArray<ChapterData['questions'][number]>> = [];
  let cursor = 0;
  while (picked.length < count) {
    let addedInPass = false;
    for (const pool of poolsBySubject) {
      if (cursor < pool.length && picked.length < count) {
        picked.push(pool[cursor]);
        addedInPass = true;
      }
    }
    if (!addedInPass) break;
    cursor += 1;
  }

  return shuffleArray(picked);
}

export function buildMixedQuizQuestions(subjectId: SubjectId | 'all', count = 10) {
  return buildCustomMixQuizQuestions(
    subjectId === 'all' ? ALL_SUBJECT_IDS : [subjectId],
    count
  );
}
