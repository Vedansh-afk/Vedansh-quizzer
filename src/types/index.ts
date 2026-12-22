export type SubjectId = 'maths' | 'science' | 'sst' | 'sanskrit' | 'english' | 'hindi';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  textbook: string;
  subtitle: string;
  accentHex: string;
  softBg: string;
  image?: string;
  ncertUrl: string;
  badgeText: string;
}

export interface NoteSection {
  heading: string;
  points: string[];
  formulaOrQuote?: string;
}

export interface StudySlide {
  title: string;
  bullets: string[];
  keyTakeaway: string;
  speakerNote?: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  subjectId?: SubjectId;
  chapterLabel?: string;
}

export interface ChapterData {
  id: string;
  subjectId: SubjectId;
  chapterNumber: number;
  unitLabel?: string;
  title: string;
  shortDesc: string;
  readTimeMin: number;
  diagramId?: AnimatedDiagramId;
  notes: NoteSection[];
  keyTerms: Array<{ term: string; definition: string }>;
  examTip: string;
  slides: StudySlide[];
  flashcards: FlashcardItem[];
  questions: QuizQuestion[];
}

export type AnimatedDiagramId =
  | 'electric-circuit'
  | 'heat-transfer'
  | 'acid-base-ph'
  | 'parallel-lines'
  | 'earth-moon-sun'
  | 'water-cycle-climate'
  | 'fractions-lab'
  | 'photosynthesis'
  | 'light-reflection'
  | 'sound-waves';

export interface QuizAttempt {
  id: string;
  chapterId: string;
  subjectId: SubjectId;
  title: string;
  score: number;
  total: number;
  percentage: number;
  durationSec: number;
  completedAt: string;
  isAiGenerated?: boolean;
}

export interface KeepStyleNote {
  id: string;
  title: string;
  body: string;
  checklist: Array<{ id: string; text: string; done: boolean }>;
  color: 'white' | 'sky' | 'emerald' | 'amber' | 'rose' | 'lavender';
  pinned: boolean;
  subjectTag?: SubjectId | 'general';
  updatedAt: string;
}

export interface DiagramShape {
  id: string;
  kind: 'rect' | 'circle' | 'diamond' | 'text';
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  fill: string;
  stroke: string;
}

export interface DiagramArrow {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
  color: string;
}

export interface CustomDiagram {
  id: string;
  title: string;
  subjectId: SubjectId | 'general';
  shapes: DiagramShape[];
  arrows: DiagramArrow[];
  updatedAt: string;
}

export interface GoogleSlideRecord {
  presentationId: string;
  title: string;
  chapterId?: string;
  url: string;
  createdAt: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  section: string;
  avatarColor: string;
  avatarDataUrl?: string;
  avatarEmoji?: string;
  createdAt: string;
}

export interface StudentStoreData {
  masteredFlashcards: Record<string, string[]>; // chapterId -> flashcardIds
  readChapters: string[];
  attempts: QuizAttempt[];
  notes: KeepStyleNote[];
  customDiagrams: CustomDiagram[];
  googleSlides: GoogleSlideRecord[];
}

export interface AppStorageState {
  activeStudentId: string;
  students: StudentProfile[];
  dataByStudent: Record<string, StudentStoreData>;
}

export type AppView =
  | 'home'
  | 'subject'
  | 'chapter'
  | 'diagrams'
  | 'ai-quiz'
  | 'notes';
