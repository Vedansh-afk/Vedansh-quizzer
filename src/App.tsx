import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  Menu,
  PenTool,
  Presentation,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type {
  AppStorageState,
  AppView,
  CustomDiagram,
  KeepStyleNote,
  QuizQuestion,
  StudentProfile,
  SubjectId,
} from './types';
import { HERO_IMAGE, SUBJECT_MAP, SUBJECTS } from './data/subjects';
import {
  ALL_CHAPTERS,
  CHAPTERS_BY_SUBJECT,
  buildCustomMixQuizQuestions,
  buildMixedQuizQuestions,
  findChapterById,
} from './data/syllabus';
import { calculateStudentOverview } from './utils/quizLogic';
import { sfx } from './utils/sfx';
import {
  createEmptyStudentData,
  loadAppState,
  normalizeStudentName,
  saveAppState,
} from './utils/storage';
import { AnimatedDiagramSandbox } from './components/AnimatedDiagrams';
import { AiQuizStudio } from './components/AiQuizStudio';
import { ChapterWorkspace } from './components/ChapterWorkspace';
import { DiagramBuilder } from './components/DiagramBuilder';
import { MockTestRunner } from './components/MockTestRunner';
import { QuickNotesBoard } from './components/QuickNotesBoard';
import { ResilientImage } from './components/ResilientImage';
import { SanskritArtwork } from './components/SanskritArtwork';
import { StudentAvatar } from './components/StudentAvatar';
import { StudentProfileModal } from './components/StudentProfileModal';
import { VedanshLogo } from './components/VedanshLogo';

export default function App() {
  const [store, setStore] = useState<AppStorageState>(() => loadAppState());
  const [view, setView] = useState<AppView>('home');
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('science');
  const [activeChapterId, setActiveChapterId] = useState<string>('sci-3');
  const [chapterSearch, setChapterSearch] = useState('');
  const [diagramMode, setDiagramMode] = useState<'animated' | 'builder'>('animated');
  const [showProfiles, setShowProfiles] = useState(false);
  const [profileInitialTab, setProfileInitialTab] = useState<'profiles' | 'leaderboard' | 'scores'>('profiles');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundMuted, setSoundMuted] = useState(() => sfx.isMuted());
  const [mixedQuiz, setMixedQuiz] = useState<{
    title: string;
    subjectId: SubjectId;
    questions: QuizQuestion[];
    timeLimitSec?: number;
  } | null>(null);
  const [showMixBuilder, setShowMixBuilder] = useState(false);
  const [mixSubjects, setMixSubjects] = useState<SubjectId[]>([
    'maths',
    'science',
    'sst',
    'sanskrit',
    'english',
    'hindi',
  ]);
  const [mixCount, setMixCount] = useState(18);
  const [mixTimerMin, setMixTimerMin] = useState(0);

  useEffect(() => {
    saveAppState(store);
  }, [store]);

  const activeStudent =
    store.students.find((s) => s.id === store.activeStudentId) ?? store.students[0];
  const studentData =
    store.dataByStudent[activeStudent.id] ?? createEmptyStudentData();

  const updateStudentData = (
    updater: (prev: typeof studentData) => typeof studentData
  ) => {
    setStore((prev) => {
      const current = prev.dataByStudent[activeStudent.id] ?? createEmptyStudentData();
      return {
        ...prev,
        dataByStudent: {
          ...prev.dataByStudent,
          [activeStudent.id]: updater(current),
        },
      };
    });
  };

  const overview = useMemo(
    () =>
      calculateStudentOverview(
        studentData.attempts,
        studentData.masteredFlashcards,
        ALL_CHAPTERS.length,
        studentData.readChapters
      ),
    [studentData]
  );

  const navigate = (nextView: AppView) => {
    sfx.playTap();
    setMixedQuiz(null);
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchMixedQuiz = (
    subjectId: SubjectId | 'all',
    label: string,
    count = 10,
    timeLimitSec?: number
  ) => {
    sfx.playPop();
    const qs = buildMixedQuizQuestions(subjectId, count);
    setView('subject');
    setShowMixBuilder(false);
    setMixedQuiz({
      title: `${count}-Q Quiz: ${label}`,
      subjectId: subjectId === 'all' ? 'science' : subjectId,
      questions: qs,
      timeLimitSec,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchCustomMixQuiz = () => {
    if (mixSubjects.length === 0) return;
    sfx.playPop();
    const qs = buildCustomMixQuizQuestions(mixSubjects, mixCount);
    setView('subject');
    setShowMixBuilder(false);
    const label =
      mixSubjects.length === 6
        ? 'All 6 Subjects Balanced Mix'
        : `${mixSubjects.length}-Subject Balanced Mix`;
    setMixedQuiz({
      title: `${qs.length}-Q ${label}`,
      subjectId: mixSubjects[0],
      questions: qs,
      timeLimitSec: mixTimerMin > 0 ? mixTimerMin * 60 : undefined,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSubject = (subjectId: SubjectId) => {
    setActiveSubjectId(subjectId);
    setChapterSearch('');
    navigate('subject');
  };

  const openChapter = (chapterId: string) => {
    const found = findChapterById(chapterId);
    if (!found) return;
    setActiveSubjectId(found.subjectId);
    setActiveChapterId(found.id);
    navigate('chapter');
  };

  const handleToggleRead = (chapterId: string) => {
    updateStudentData((prev) => {
      const exists = prev.readChapters.includes(chapterId);
      return {
        ...prev,
        readChapters: exists
          ? prev.readChapters.filter((id) => id !== chapterId)
          : [...prev.readChapters, chapterId],
      };
    });
  };

  const handleToggleFlashcard = (chapterId: string, cardId: string) => {
    updateStudentData((prev) => {
      const list = prev.masteredFlashcards[chapterId] ?? [];
      const nextList = list.includes(cardId)
        ? list.filter((id) => id !== cardId)
        : [...list, cardId];
      return {
        ...prev,
        masteredFlashcards: {
          ...prev.masteredFlashcards,
          [chapterId]: nextList,
        },
      };
    });
  };

  const handleRecordAttempt = (
    chapterId: string,
    subjectId: SubjectId,
    title: string,
    result: { score: number; total: number; percentage: number; durationSec: number },
    isAiGenerated = false
  ) => {
    updateStudentData((prev) => ({
      ...prev,
      attempts: [
        {
          id: `att-${Date.now()}`,
          chapterId,
          subjectId,
          title,
          ...result,
          completedAt: new Date().toISOString(),
          isAiGenerated,
        },
        ...prev.attempts,
      ],
    }));
  };

  const handleSaveNote = (note: KeepStyleNote) => {
    updateStudentData((prev) => {
      const exists = prev.notes.some((n) => n.id === note.id);
      return {
        ...prev,
        notes: exists
          ? prev.notes.map((n) => (n.id === note.id ? note : n))
          : [note, ...prev.notes],
      };
    });
  };

  const handleDeleteNote = (id: string) => {
    updateStudentData((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  };

  const handleSaveDiagram = (diagram: CustomDiagram) => {
    updateStudentData((prev) => {
      const exists = prev.customDiagrams.some((d) => d.id === diagram.id);
      return {
        ...prev,
        customDiagrams: exists
          ? prev.customDiagrams.map((d) => (d.id === diagram.id ? diagram : d))
          : [diagram, ...prev.customDiagrams],
      };
    });
  };

  const handleDeleteDiagram = (id: string) => {
    updateStudentData((prev) => ({
      ...prev,
      customDiagrams: prev.customDiagrams.filter((d) => d.id !== id),
    }));
  };

  const handleSwitchStudent = (id: string) => {
    setStore((prev) => ({
      ...prev,
      activeStudentId: id,
      dataByStudent: {
        ...prev.dataByStudent,
        [id]: prev.dataByStudent[id] ?? createEmptyStudentData(),
      },
    }));
    setShowProfiles(false);
  };

  const handleCreateStudent = (
    name: string,
    section: string,
    avatarColor: string,
    avatarDataUrl?: string,
    avatarEmoji?: string
  ) => {
    const cleanName = name.trim();
    const norm = normalizeStudentName(cleanName);
    setStore((prev) => {
      const existing = prev.students.find((s) => normalizeStudentName(s.name) === norm);
      if (existing) {
        return { ...prev, activeStudentId: existing.id };
      }
      const newProfile: StudentProfile = {
        id: `student-${Date.now()}`,
        name: cleanName,
        section,
        avatarColor,
        avatarDataUrl,
        avatarEmoji,
        createdAt: new Date().toISOString(),
      };
      return {
        activeStudentId: newProfile.id,
        students: [...prev.students, newProfile],
        dataByStudent: {
          ...prev.dataByStudent,
          [newProfile.id]: createEmptyStudentData(),
        },
      };
    });
  };

  const handleUpdateStudent = (
    id: string,
    patch: Partial<Pick<StudentProfile, 'name' | 'section' | 'avatarColor' | 'avatarDataUrl' | 'avatarEmoji'>>
  ) => {
    setStore((prev) => {
      if (patch.name) {
        const norm = normalizeStudentName(patch.name);
        const conflict = prev.students.some(
          (other) => other.id !== id && normalizeStudentName(other.name) === norm
        );
        if (conflict) return prev;
      }
      return {
        ...prev,
        students: prev.students.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      };
    });
  };

  const handleDeleteStudent = (id: string) => {
    setStore((prev) => {
      if (prev.students.length <= 1) return prev;
      const nextStudents = prev.students.filter((s) => s.id !== id);
      const nextData = { ...prev.dataByStudent };
      delete nextData[id];
      return {
        activeStudentId: prev.activeStudentId === id ? nextStudents[0].id : prev.activeStudentId,
        students: nextStudents,
        dataByStudent: nextData,
      };
    });
  };

  const activeSubject = SUBJECT_MAP[activeSubjectId];
  const activeChapter = findChapterById(activeChapterId) ?? ALL_CHAPTERS[0];
  const activeSubjectChapters = CHAPTERS_BY_SUBJECT[activeChapter.subjectId] ?? [];
  const activeChapterPos = activeSubjectChapters.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = activeChapterPos > 0 ? activeSubjectChapters[activeChapterPos - 1] : null;
  const nextChapter =
    activeChapterPos >= 0 && activeChapterPos < activeSubjectChapters.length - 1
      ? activeSubjectChapters[activeChapterPos + 1]
      : null;
  const subjectChapters = CHAPTERS_BY_SUBJECT[activeSubjectId].filter((ch) => {
    const q = chapterSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      ch.title.toLowerCase().includes(q) ||
      ch.shortDesc.toLowerCase().includes(q) ||
      String(ch.chapterNumber).includes(q)
    );
  });

  const navItems: Array<{ label: string; view: AppView }> = [
    { label: 'Subjects', view: 'subject' },
    { label: 'Diagrams', view: 'diagrams' },
    { label: 'AI Quiz', view: 'ai-quiz' },
    { label: 'Notes', view: 'notes' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FC] text-[#0F172A]">
      {/* Top Bar Contract: Zone 1 Brand | Zone 2 5 Nav Links | Zone 3 1 Primary Action */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-8">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 font-display text-base sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#0284C7] transition-colors"
          >
            <VedanshLogo size={28} />
            <span>vedansh quizzerr</span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            {navItems.map((item) => {
              const isCurrent =
                view === item.view || (item.view === 'subject' && view === 'chapter');
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => navigate(item.view)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-slate-900 border-[#0284C7] font-semibold'
                      : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setProfileInitialTab('profiles');
                setShowProfiles(true);
              }}
              aria-label={`Active student profile: ${activeStudent.name}. Click to switch or manage.`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <StudentAvatar student={activeStudent} size="xs" />
              <span className="max-w-[68px] sm:max-w-[110px] truncate">{activeStudent.name}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-white border-t border-slate-100 px-4 py-3 grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => navigate(item.view)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold cursor-pointer ${
                  view === item.view ? 'bg-sky-50 text-[#0284C7]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {view === 'home' && (
          <div className="space-y-12 sm:space-y-14 animate-fade-up">
            {/* Hero Split */}
            <section className="grid lg:grid-cols-[1.08fr_1fr] gap-8 items-stretch">
              <div className="flex flex-col justify-center space-y-6 py-2">
                <p className="text-sm font-medium text-[#0284C7]">
                  {(() => {
                    const hr = new Date().getHours();
                    const greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
                    return `${greet}, ${activeStudent.name} · Class 7 NCERT`;
                  })()}
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-display font-bold tracking-tight text-slate-900 leading-[1.08] [text-wrap:balance]">
                  Study smarter, remember longer, and actually enjoy revision.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  All 6 official NCERT Class 7 subjects — Maths, Science, SST, Sanskrit, English, and Hindi. Read clear long notes, flip flashcards, explore interactive diagrams, and test yourself anytime.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => openSubject('science')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] text-white text-sm font-semibold shadow-sm hover:bg-[#0369A1] transition-colors cursor-pointer"
                  >
                    Jump Into Chapters <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('ai-quiz')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#0284C7]" /> Make Quiz from PDF (50 MB)
                  </button>
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-200/80 bg-white shadow-sm min-h-[260px]">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Sunlit Class 7 study desk with geometry compass, prism, globe, open science notebooks, and paper boat"
                  className="w-full h-full object-cover"
                  fallbackLabel="vedansh quizzerr Class 7 Study Studio"
                />
              </div>
            </section>

            {/* Full-width 4-Column KPI Progress Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="text-xs font-medium text-slate-500">Chapters Completed</div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-slate-900 tabular-nums">
                  {overview.completedChapters}
                  <span className="text-base font-normal text-slate-400"> / {ALL_CHAPTERS.length}</span>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="text-xs font-medium text-slate-500">Mock Tests Taken</div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-slate-900 tabular-nums">
                  {overview.testsTaken}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="text-xs font-medium text-slate-500">Average Score</div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-emerald-700 tabular-nums">
                  {overview.testsTaken > 0 ? `${overview.averagePercentage}%` : '—'}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="text-xs font-medium text-slate-500">Flashcards Mastered</div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-sky-700 tabular-nums">
                  {overview.flashcardsMastered}
                </div>
              </div>
            </section>

            {/* Friendly Daily Study Tip */}
            <section className="rounded-2xl bg-white border border-slate-200/80 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Quick study nudge: </span>
                {[
                  'Read one chapter summary, flip 5 flashcards, then take its 10-question quiz — 15 focused minutes beats 2 hours of cramming.',
                  'Teaching a tough concept out loud to an imaginary friend helps you spot what you truly remember.',
                  'Hit the Listen button on Hindi & Sanskrit flashcards to lock in tricky pronunciation while revising.',
                  'Upload your teacher’s PDF notes (up to 50 MB) and pick just the pages from today’s class for a quick self-check.',
                  'Try explaining every diagram without looking at the labels first — then toggle the lab controls to double-check!',
                ][new Date().getDate() % 5]}
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setProfileInitialTab('leaderboard');
                    setShowProfiles(true);
                  }}
                  className="text-xs font-semibold text-amber-700 hover:underline whitespace-nowrap cursor-pointer"
                >
                  View Leaderboard
                </button>
                <button
                  type="button"
                  onClick={() => launchMixedQuiz('all', 'Daily Warm-up', 10)}
                  className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Take a 10-Q warm-up →
                </button>
              </div>
            </section>

            {/* 6 Subject Cards */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                    Class 7 NCERT Subjects
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {ALL_CHAPTERS.length} chapters · {ALL_CHAPTERS.length * 10} quiz questions · {ALL_CHAPTERS.reduce((sum, c) => sum + c.flashcards.length, 0)} flashcards · notes &amp; slides included
                  </p>
                </div>
                <a
                  href="https://ncert.nic.in/textbook.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:underline"
                >
                  Official NCERT Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {SUBJECTS.map((subject) => {
                  const chapters = CHAPTERS_BY_SUBJECT[subject.id];
                  const doneCount = chapters.filter((c) => studentData.readChapters.includes(c.id)).length;
                  const pct = Math.round((doneCount / chapters.length) * 100);
                  return (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => openSubject(subject.id)}
                      className="group text-left bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full bg-slate-50 overflow-hidden border-b border-slate-100">
                        {subject.image ? (
                          <ResilientImage
                            src={subject.image}
                            alt={`${subject.name} ${subject.textbook} illustration`}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                            fallbackLabel={`${subject.name} · ${subject.textbook}`}
                          />
                        ) : (
                          <SanskritArtwork className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300" />
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-1">
                          <div className="text-xs font-medium text-slate-500">
                            {subject.textbook} · {chapters.length} chapters
                          </div>
                          <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                            {subject.name}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">{subject.subtitle}</p>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs text-slate-500 tabular-nums">
                            <span>{doneCount} of {chapters.length} completed</span>
                            <span className="font-semibold text-slate-700">{pct}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${pct}%`, backgroundColor: subject.accentHex }}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Interactive Diagram Preview */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                    Learn Visually with Animated Diagrams
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Explore 10 interactive simulations (with sound &amp; live physics) or draw your own custom diagrams.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => { setDiagramMode('builder'); navigate('diagrams'); }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <PenTool className="w-4 h-4" /> Create Diagram
                  </button>
                  <button
                    type="button"
                    onClick={() => { setDiagramMode('animated'); navigate('diagrams'); }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:underline cursor-pointer"
                  >
                    See All 10 Labs <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <AnimatedDiagramSandbox initialId="electric-circuit" compact />
            </section>

            {/* Quick Tool Row */}
            <section className="grid md:grid-cols-3 gap-5">
              <button
                type="button"
                onClick={() => navigate('ai-quiz')}
                className="text-left bg-white rounded-2xl border border-slate-200/90 p-6 hover:border-[#0284C7] transition-colors cursor-pointer space-y-2"
              >
                <Sparkles className="w-6 h-6 text-[#0284C7]" />
                <h3 className="text-lg font-display font-semibold text-slate-900">Fast PDF Quiz Maker</h3>
                <p className="text-sm text-slate-600">
                  Drop a textbook PDF (up to 50 MB) or paste rough notes and get a custom graded quiz in seconds.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigate('notes')}
                className="text-left bg-white rounded-2xl border border-slate-200/90 p-6 hover:border-amber-500 transition-colors cursor-pointer space-y-2"
              >
                <BookOpen className="w-6 h-6 text-amber-600" />
                <h3 className="text-lg font-display font-semibold text-slate-900">Keep-Style Quick Notes</h3>
                <p className="text-sm text-slate-600">
                  Pin color-coded revision notes and checklists saved privately per student profile.
                </p>
              </button>

              <button
                type="button"
                onClick={() => openSubject('science')}
                className="text-left bg-white rounded-2xl border border-slate-200/90 p-6 hover:border-emerald-500 transition-colors cursor-pointer space-y-2"
              >
                <Presentation className="w-6 h-6 text-emerald-600" />
                <h3 className="text-lg font-display font-semibold text-slate-900">Inbuilt Chapter Slides</h3>
                <p className="text-sm text-slate-600">
                  Every NCERT chapter has built-in slides with speaker notes, themes, auto-play, and offline HTML export.
                </p>
              </button>
            </section>
          </div>
        )}

        {view === 'subject' && (
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> All Subjects
            </button>

            {/* Subject Switcher */}
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => { setActiveSubjectId(s.id); setChapterSearch(''); }}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    s.id === activeSubjectId
                      ? 'text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                  style={s.id === activeSubjectId ? { backgroundColor: s.accentHex } : undefined}
                >
                  {s.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  NCERT Class 7 · {activeSubject.textbook}
                </p>
                <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900">
                  {activeSubject.name} Chapters
                </h1>
                <p className="text-slate-600 mt-1">{activeSubject.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => launchMixedQuiz(activeSubject.id, activeSubject.name, 10)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4 text-[#0284C7]" /> {activeSubject.name} 10 Q
                </button>
                <button
                  type="button"
                  onClick={() => launchMixedQuiz('all', 'All 6 Subjects', 20)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" /> Mega Mix (20 Q)
                </button>
                <button
                  type="button"
                  onClick={() => launchMixedQuiz('all', 'Class 7 Challenge', 30, 15 * 60)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0284C7] text-white text-xs sm:text-sm font-semibold hover:bg-[#0369A1] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" /> Boss Quiz (30 Q)
                </button>
                <button
                  type="button"
                  onClick={() => setShowMixBuilder((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4 text-emerald-600" /> Custom Mix
                </button>
                <div className="relative w-full sm:w-56">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={chapterSearch}
                    onChange={(e) => setChapterSearch(e.target.value)}
                    placeholder="Search chapters…"
                    aria-label="Search chapters"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
                  />
                </div>
              </div>
            </div>

            {showMixBuilder && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4 animate-fade-up">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-display font-bold text-slate-900">Build Your Balanced Mix Quiz</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Questions are picked evenly across every selected subject — and you’ll get a subject-by-subject score chart after submitting!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowMixBuilder(false)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">Pick subjects ({mixSubjects.length} of 6)</span>
                    <button
                      type="button"
                      onClick={() => setMixSubjects(SUBJECTS.map((s) => s.id))}
                      className="text-[#0284C7] font-semibold hover:underline cursor-pointer"
                    >
                      Select all 6
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECTS.map((s) => {
                      const active = mixSubjects.includes(s.id);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() =>
                            setMixSubjects((prev) =>
                              prev.includes(s.id)
                                ? prev.length > 1
                                  ? prev.filter((id) => id !== s.id)
                                  : prev
                                : [...prev, s.id]
                            )
                          }
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                            active
                              ? 'text-white border-transparent'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                          style={active ? { backgroundColor: s.accentHex } : undefined}
                        >
                          {s.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-end justify-between gap-4 pt-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <div>
                      <label htmlFor="mix-count" className="block text-xs font-medium text-slate-600 mb-1">
                        Questions
                      </label>
                      <select
                        id="mix-count"
                        value={mixCount}
                        onChange={(e) => setMixCount(Number(e.target.value))}
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                      >
                        <option value={12}>12 Qs</option>
                        <option value={18}>18 Qs</option>
                        <option value={24}>24 Qs</option>
                        <option value={30}>30 Qs</option>
                        <option value={42}>42 Qs</option>
                        <option value={50}>50 Mega Qs</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="mix-timer" className="block text-xs font-medium text-slate-600 mb-1">
                        Timer
                      </label>
                      <select
                        id="mix-timer"
                        value={mixTimerMin}
                        onChange={(e) => setMixTimerMin(Number(e.target.value))}
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                      >
                        <option value={0}>Relaxed (No timer)</option>
                        <option value={5}>5 min sprint</option>
                        <option value={10}>10 min exam</option>
                        <option value={15}>15 min challenge</option>
                        <option value={20}>20 min full run</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={launchCustomMixQuiz}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" /> Start Balanced Quiz
                  </button>
                </div>
              </div>
            )}

            {mixedQuiz && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#0284C7]">Balanced Practice Mode</p>
                  <button
                    type="button"
                    onClick={() => setMixedQuiz(null)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Close Mixed Test
                  </button>
                </div>
                <MockTestRunner
                  title={mixedQuiz.title}
                  subtitle={`${mixedQuiz.questions.length} fairly balanced NCERT Class 7 questions`}
                  questions={mixedQuiz.questions}
                  accentHex="#0284C7"
                  timeLimitSec={mixedQuiz.timeLimitSec}
                  onReviseSubject={(sid) => {
                    setMixedQuiz(null);
                    openSubject(sid);
                  }}
                  onComplete={(res) =>
                    handleRecordAttempt(`mix-${Date.now()}`, mixedQuiz.subjectId, mixedQuiz.title, res)
                  }
                />
              </div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjectChapters.map((ch) => {
                const isRead = studentData.readChapters.includes(ch.id);
                const mastered = (studentData.masteredFlashcards[ch.id] ?? []).length;
                const bestAttempt = studentData.attempts
                  .filter((a) => a.chapterId === ch.id)
                  .reduce((max, a) => Math.max(max, a.percentage), -1);

                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => openChapter(ch.id)}
                    className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 hover:border-[#0284C7] hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-mono font-semibold">
                          Chapter {ch.chapterNumber}
                        </span>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Done
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-display font-semibold text-slate-900 leading-snug">
                        {ch.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2">{ch.shortDesc}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-3 border-t border-slate-100 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" /> {mastered}/{ch.flashcards.length} cards
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{ch.slides.length} slides</span>
                      <span aria-hidden="true">·</span>
                      <span className={bestAttempt >= 0 ? 'font-semibold text-emerald-700' : ''}>
                        {bestAttempt >= 0 ? `Best ${bestAttempt}%` : '10 Q test'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {view === 'chapter' && (
          <ChapterWorkspace
            chapter={activeChapter}
            subject={SUBJECT_MAP[activeChapter.subjectId]}
            isRead={studentData.readChapters.includes(activeChapter.id)}
            masteredIds={studentData.masteredFlashcards[activeChapter.id] ?? []}
            onBackToSubject={() => openSubject(activeChapter.subjectId)}
            onToggleRead={handleToggleRead}
            onToggleFlashcardMastered={handleToggleFlashcard}
            onRecordQuizScore={(res) =>
              handleRecordAttempt(
                activeChapter.id,
                activeChapter.subjectId,
                `${SUBJECT_MAP[activeChapter.subjectId].name} Ch ${activeChapter.chapterNumber}: ${activeChapter.title}`,
                res
              )
            }
            onOpenDiagramLab={() => { setDiagramMode('animated'); navigate('diagrams'); }}
            prevChapter={prevChapter}
            nextChapter={nextChapter}
            onSelectChapter={openChapter}
          />
        )}

        {view === 'diagrams' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-display font-bold text-slate-900">Diagram Lab &amp; Builder</h1>
                <p className="text-slate-600 mt-1">
                  Explore interactive Class 7 animated simulations or create and save your own labeled diagrams.
                </p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-slate-200/70">
                <button
                  type="button"
                  onClick={() => setDiagramMode('animated')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                    diagramMode === 'animated' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Animated Labs (10)
                </button>
                <button
                  type="button"
                  onClick={() => setDiagramMode('builder')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                    diagramMode === 'builder' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Create Diagram
                </button>
              </div>
            </div>

            {diagramMode === 'animated' ? (
              <AnimatedDiagramSandbox initialId="electric-circuit" />
            ) : (
              <DiagramBuilder
                savedDiagrams={studentData.customDiagrams}
                onSaveDiagram={handleSaveDiagram}
                onDeleteDiagram={handleDeleteDiagram}
              />
            )}
          </div>
        )}

        {view === 'ai-quiz' && (
          <AiQuizStudio
            studentId={activeStudent.id}
            studentName={activeStudent.name}
            onRecordScore={(title, score, total, percentage, durationSec) =>
              handleRecordAttempt(
                `ai-${Date.now()}`,
                'science',
                title,
                { score, total, percentage, durationSec },
                true
              )
            }
          />
        )}

        {view === 'notes' && (
          <QuickNotesBoard
            notes={studentData.notes}
            onSaveNote={handleSaveNote}
            onDeleteNote={handleDeleteNote}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200/80 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="inline-flex items-center gap-2">
            <VedanshLogo size={20} />
            <span className="font-semibold text-slate-700">vedansh quizzerr</span>
            <span>· NCERT Class 7 Study Studio · All student data stored locally</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://ncert.nic.in/textbook.php"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-800"
            >
              NCERT Textbooks
            </a>
            <button
              type="button"
              onClick={() => setSoundMuted(sfx.toggleMute())}
              className="inline-flex items-center gap-1.5 hover:text-slate-800 cursor-pointer"
              aria-label={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            >
              {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#0284C7]" />}
              {soundMuted ? 'SFX Off' : 'SFX On'}
            </button>
            <button type="button" onClick={() => setShowProfiles(true)} className="hover:text-slate-800 cursor-pointer">
              Switch Student
            </button>
          </div>
        </div>
      </footer>

      {showProfiles && (
        <StudentProfileModal
          students={store.students}
          activeStudentId={store.activeStudentId}
          dataByStudent={store.dataByStudent}
          attempts={studentData.attempts}
          initialTab={profileInitialTab}
          onSwitchStudent={handleSwitchStudent}
          onCreateStudent={handleCreateStudent}
          onUpdateStudent={handleUpdateStudent}
          onDeleteStudent={handleDeleteStudent}
          onClose={() => setShowProfiles(false)}
        />
      )}
    </div>
  );
}
