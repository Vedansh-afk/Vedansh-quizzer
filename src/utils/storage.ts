import type { AppStorageState, StudentProfile, StudentStoreData } from '../types';

const STORAGE_KEY = 'vedansh_quizzerr_v1';

export const AVATAR_COLORS = [
  '#0284C7',
  '#059669',
  '#D97706',
  '#0F766E',
  '#BE185D',
  '#4F46E5',
];

export function createEmptyStudentData(): StudentStoreData {
  return {
    masteredFlashcards: {},
    readChapters: [],
    attempts: [],
    notes: [
      {
        id: 'welcome-note-1',
        title: 'Class 7 Exam Checklist',
        body: 'Track daily revision across all 6 NCERT textbooks.',
        checklist: [
          { id: 'c1', text: 'Revise Science Ch 3 Electric Circuits diagram', done: false },
          { id: 'c2', text: 'Practice 10 Maths Ganita Prakash fractions questions', done: false },
          { id: 'c3', text: 'Flip Sanskrit Deepakam Ch 1 & 2 flashcards', done: false },
        ],
        color: 'sky',
        pinned: true,
        subjectTag: 'general',
        updatedAt: new Date().toISOString(),
      },
    ],
    customDiagrams: [
      {
        id: 'starter-diagram-1',
        title: 'Photosynthesis Flow',
        subjectId: 'science',
        shapes: [
          { id: 's1', kind: 'circle', x: 110, y: 120, width: 110, height: 70, label: 'Sunlight', fill: '#FEF3C7', stroke: '#D97706' },
          { id: 's2', kind: 'rect', x: 290, y: 110, width: 130, height: 80, label: 'Green Leaf (Chlorophyll)', fill: '#DCFCE7', stroke: '#059669' },
          { id: 's3', kind: 'rect', x: 495, y: 70, width: 120, height: 64, label: 'Glucose (Food)', fill: '#E0F2FE', stroke: '#0284C7' },
          { id: 's4', kind: 'rect', x: 495, y: 170, width: 120, height: 64, label: 'Oxygen (O₂)', fill: '#F0FDFA', stroke: '#0F766E' },
        ],
        arrows: [
          { id: 'a1', fromId: 's1', toId: 's2', label: 'Energy', color: '#D97706' },
          { id: 'a2', fromId: 's2', toId: 's3', label: 'Stores', color: '#0284C7' },
          { id: 'a3', fromId: 's2', toId: 's4', label: 'Releases', color: '#0F766E' },
        ],
        updatedAt: new Date().toISOString(),
      },
    ],
    googleSlides: [],
  };
}

export function createDefaultState(): AppStorageState {
  const defaultStudent: StudentProfile = {
    id: 'student-vedansh',
    name: 'Vedansh',
    section: 'Class 7 - A',
    avatarColor: '#0284C7',
    createdAt: new Date().toISOString(),
  };

  return {
    activeStudentId: defaultStudent.id,
    students: [defaultStudent],
    dataByStudent: {
      [defaultStudent.id]: createEmptyStudentData(),
    },
  };
}

export function normalizeStudentName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

function mergeStudentData(base: StudentStoreData, extra: StudentStoreData): StudentStoreData {
  const mergedFlashcards: Record<string, string[]> = { ...base.masteredFlashcards };
  for (const [chId, ids] of Object.entries(extra.masteredFlashcards || {})) {
    mergedFlashcards[chId] = Array.from(new Set([...(mergedFlashcards[chId] ?? []), ...ids]));
  }
  const seenAttemptIds = new Set(base.attempts.map((a) => a.id));
  const seenNoteIds = new Set(base.notes.map((n) => n.id));
  const seenDiagramIds = new Set(base.customDiagrams.map((d) => d.id));
  const seenSlideIds = new Set(base.googleSlides.map((g) => g.presentationId));

  return {
    masteredFlashcards: mergedFlashcards,
    readChapters: Array.from(new Set([...(base.readChapters ?? []), ...(extra.readChapters ?? [])])),
    attempts: [
      ...(base.attempts ?? []),
      ...(extra.attempts ?? []).filter((a) => !seenAttemptIds.has(a.id)),
    ].sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
    notes: [...(base.notes ?? []), ...(extra.notes ?? []).filter((n) => !seenNoteIds.has(n.id))],
    customDiagrams: [
      ...(base.customDiagrams ?? []),
      ...(extra.customDiagrams ?? []).filter((d) => !seenDiagramIds.has(d.id)),
    ],
    googleSlides: [
      ...(base.googleSlides ?? []),
      ...(extra.googleSlides ?? []).filter((g) => !seenSlideIds.has(g.presentationId)),
    ],
  };
}

function progressScore(data: StudentStoreData | undefined): number {
  if (!data) return 0;
  const cards = Object.values(data.masteredFlashcards ?? {}).reduce((s, a) => s + a.length, 0);
  return (data.readChapters?.length ?? 0) * 20 + (data.attempts?.length ?? 0) * 15 + cards * 5;
}

export function loadAppState(): AppStorageState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as AppStorageState;
    if (!parsed || !Array.isArray(parsed.students) || parsed.students.length === 0) {
      return createDefaultState();
    }

    // Deduplicate: strictly one profile per student (normalized name)
    const uniqueByKey = new Map<string, StudentProfile>();
    const dataByStudent: Record<string, StudentStoreData> = {};
    const idRemap = new Map<string, string>();

    for (const s of parsed.students) {
      const key = normalizeStudentName(s.name || 'Student');
      const incomingData = parsed.dataByStudent?.[s.id] ?? createEmptyStudentData();
      const existing = uniqueByKey.get(key);

      if (!existing) {
        uniqueByKey.set(key, s);
        dataByStudent[s.id] = incomingData;
        idRemap.set(s.id, s.id);
      } else {
        const existingData = dataByStudent[existing.id] ?? createEmptyStudentData();
        const keepIncoming = progressScore(incomingData) > progressScore(existingData);
        const winner: StudentProfile = keepIncoming
          ? {
              ...s,
              id: existing.id,
              avatarDataUrl: s.avatarDataUrl || existing.avatarDataUrl,
              avatarEmoji: s.avatarEmoji || existing.avatarEmoji,
            }
          : {
              ...existing,
              avatarDataUrl: existing.avatarDataUrl || s.avatarDataUrl,
              avatarEmoji: existing.avatarEmoji || s.avatarEmoji,
            };
        uniqueByKey.set(key, winner);
        dataByStudent[existing.id] = mergeStudentData(existingData, incomingData);
        idRemap.set(s.id, existing.id);
      }
    }

    const dedupedStudents = Array.from(uniqueByKey.values());
    const remappedActive = idRemap.get(parsed.activeStudentId) ?? dedupedStudents[0].id;
    const activeStudentId = dedupedStudents.some((s) => s.id === remappedActive)
      ? remappedActive
      : dedupedStudents[0].id;

    if (!dataByStudent[activeStudentId]) {
      dataByStudent[activeStudentId] = createEmptyStudentData();
    }

    return {
      activeStudentId,
      students: dedupedStudents,
      dataByStudent,
    };
  } catch {
    return createDefaultState();
  }
}

export function saveAppState(state: AppStorageState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota exceptions gracefully
  }
}
