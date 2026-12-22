import type {
  AnimatedDiagramId,
  ChapterData,
  FlashcardItem,
  NoteSection,
  QuizQuestion,
  StudySlide,
  SubjectId,
} from '../../types';

export type CompactQuestion = [string, [string, string, string, string], number, string];
export type CompactFlashcard = [string, string, string?];

export interface CompactChapterInput {
  id: string;
  subjectId: SubjectId;
  chapterNumber: number;
  unitLabel?: string;
  title: string;
  shortDesc: string;
  readTimeMin?: number;
  diagramId?: AnimatedDiagramId;
  notes: NoteSection[];
  keyTerms: Array<[string, string]>;
  examTip: string;
  slides: Array<[string, string[], string, string?]>;
  flashcards: CompactFlashcard[];
  questions: CompactQuestion[];
}

export function buildChapter(input: CompactChapterInput): ChapterData {
  const slides: StudySlide[] = input.slides.map(([title, bullets, keyTakeaway, speakerNote]) => ({
    title,
    bullets,
    keyTakeaway,
    speakerNote,
  }));

  const flashcards: FlashcardItem[] = input.flashcards.map(([front, back, hint], idx) => ({
    id: `${input.id}-fc-${idx + 1}`,
    front,
    back,
    hint,
  }));

  const questions: QuizQuestion[] = input.questions.map(
    ([question, options, correctIndex, explanation], idx) => ({
      id: `${input.id}-q-${idx + 1}`,
      question,
      options,
      correctIndex,
      explanation,
    })
  );

  return {
    id: input.id,
    subjectId: input.subjectId,
    chapterNumber: input.chapterNumber,
    unitLabel: input.unitLabel,
    title: input.title,
    shortDesc: input.shortDesc,
    readTimeMin: input.readTimeMin ?? 6,
    diagramId: input.diagramId,
    notes: input.notes,
    keyTerms: input.keyTerms.map(([term, definition]) => ({ term, definition })),
    examTip: input.examTip,
    slides,
    flashcards,
    questions,
  };
}
