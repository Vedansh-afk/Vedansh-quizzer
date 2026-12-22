import { useMemo, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Crown,
  Flame,
  Medal,
  Plus,
  Search,
  Trash2,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import type { QuizAttempt, StudentProfile, StudentStoreData, SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';
import { AVATAR_COLORS, normalizeStudentName } from '../utils/storage';
import { sfx } from '../utils/sfx';
import {
  PRESET_AVATAR_EMOJIS,
  StudentAvatar,
  compressAvatarImage,
} from './StudentAvatar';

interface StudentProfileModalProps {
  students: StudentProfile[];
  activeStudentId: string;
  dataByStudent: Record<string, StudentStoreData>;
  attempts: QuizAttempt[];
  initialTab?: 'profiles' | 'leaderboard' | 'scores';
  onSwitchStudent: (id: string) => void;
  onCreateStudent: (
    name: string,
    section: string,
    avatarColor: string,
    avatarDataUrl?: string,
    avatarEmoji?: string
  ) => void;
  onUpdateStudent: (
    id: string,
    patch: Partial<Pick<StudentProfile, 'name' | 'section' | 'avatarColor' | 'avatarDataUrl' | 'avatarEmoji'>>
  ) => void;
  onDeleteStudent?: (id: string) => void;
  onClose: () => void;
}

type ModalTab = 'profiles' | 'leaderboard' | 'scores';
type SortKey = 'points' | 'avg' | 'best' | 'tests' | 'completed' | 'cards';

const TIERS = [
  { min: 0, label: 'Starter', colorClass: 'text-slate-600 bg-slate-100 border-slate-200', barColor: '#94A3B8' },
  { min: 80, label: 'Explorer', colorClass: 'text-emerald-700 bg-emerald-50 border-emerald-200', barColor: '#10B981' },
  { min: 250, label: 'Achiever', colorClass: 'text-sky-700 bg-sky-50 border-sky-200', barColor: '#0284C7' },
  { min: 600, label: 'Scholar', colorClass: 'text-violet-700 bg-violet-50 border-violet-200', barColor: '#7C3AED' },
  { min: 1200, label: 'Legend', colorClass: 'text-amber-700 bg-amber-50 border-amber-200', barColor: '#D97706' },
];

function getTierInfo(points: number) {
  let idx = 0;
  for (let i = 0; i < TIERS.length; i++) {
    if (points >= TIERS[i].min) idx = i;
  }
  const current = TIERS[idx];
  const next = TIERS[idx + 1] ?? null;
  const pctToNext = next
    ? Math.min(100, Math.round(((points - current.min) / (next.min - current.min)) * 100))
    : 100;
  return { current, next, pctToNext };
}

function getActiveDaysStreak(attempts: QuizAttempt[]): number {
  if (attempts.length === 0) return 0;
  const days = new Set(attempts.map((a) => a.completedAt.slice(0, 10)));
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 60; i++) {
    const key = cursor.toISOString().slice(0, 10);
    if (days.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function StudentProfileModal({
  students,
  activeStudentId,
  dataByStudent,
  attempts,
  initialTab = 'profiles',
  onSwitchStudent,
  onCreateStudent,
  onUpdateStudent,
  onDeleteStudent,
  onClose,
}: StudentProfileModalProps) {
  const [tab, setTab] = useState<ModalTab>(initialTab);
  const [sortBy, setSortBy] = useState<SortKey>('points');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [leaderSearch, setLeaderSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editSection, setEditSection] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [duplicateMatch, setDuplicateMatch] = useState<StudentProfile | null>(null);

  const [name, setName] = useState('');
  const [section, setSection] = useState('Class 7 - A');
  const [color, setColor] = useState(AVATAR_COLORS[1]);
  const [newEmoji, setNewEmoji] = useState<string | undefined>(undefined);
  const [newPhoto, setNewPhoto] = useState<string | undefined>(undefined);

  const newPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const editPhotoInputRef = useRef<HTMLInputElement | null>(null);

  const openEditor = (s: StudentProfile) => {
    if (editingId === s.id) {
      setEditingId(null);
      return;
    }
    setEditingId(s.id);
    setEditName(s.name);
    setEditSection(s.section);
    setFormError(null);
  };

  const handleSaveNameSection = (s: StudentProfile) => {
    const cleanName = editName.trim();
    if (!cleanName) {
      setFormError('Student name cannot be empty.');
      return;
    }
    const normalized = normalizeStudentName(cleanName);
    const conflict = students.find(
      (other) => other.id !== s.id && normalizeStudentName(other.name) === normalized
    );
    if (conflict) {
      setFormError(`"${conflict.name}" already has a profile. Each student can only have one profile.`);
      return;
    }
    setFormError(null);
    onUpdateStudent(s.id, { name: cleanName, section: editSection.trim() || 'Class 7' });
    sfx.playTap();
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) {
      setFormError('Please enter a student name.');
      return;
    }
    const existing = students.find(
      (s) => normalizeStudentName(s.name) === normalizeStudentName(clean)
    );
    if (existing) {
      setDuplicateMatch(existing);
      setFormError(`"${existing.name}" already has a profile! Every student gets one unique profile.`);
      return;
    }
    setDuplicateMatch(null);
    setFormError(null);
    sfx.playMastered();
    onCreateStudent(clean, section.trim() || 'Class 7', color, newPhoto, newEmoji);
    setName('');
    setNewPhoto(undefined);
    setNewEmoji(undefined);
  };

  const handleNewPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setFormError(null);
      const url = await compressAvatarImage(file);
      setNewPhoto(url);
      setNewEmoji(undefined);
      sfx.playTap();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not load image.');
    }
  };

  const handleEditPhotoUpload = async (studentId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setFormError(null);
      const url = await compressAvatarImage(file);
      onUpdateStudent(studentId, { avatarDataUrl: url, avatarEmoji: undefined });
      sfx.playMastered();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not load image.');
    }
  };

  const leaderboardAll = useMemo(() => {
    return students
      .map((s) => {
        const data = dataByStudent[s.id];
        const allAttempts = data?.attempts ?? [];
        const scopedAttempts =
          subjectFilter === 'all'
            ? allAttempts
            : allAttempts.filter((a) => a.subjectId === subjectFilter);
        const completed =
          subjectFilter === 'all'
            ? (data?.readChapters.length ?? 0)
            : (data?.readChapters.filter((cid) => cid.startsWith(subjectFilter.slice(0, 3))).length ?? 0);
        const cards = data
          ? Object.entries(data.masteredFlashcards).reduce((sum, [cid, arr]) => {
              if (subjectFilter === 'all' || cid.startsWith(subjectFilter.slice(0, 3))) {
                return sum + arr.length;
              }
              return sum;
            }, 0)
          : 0;
        const tests = scopedAttempts.length;
        const avg =
          tests > 0
            ? Math.round(scopedAttempts.reduce((sum, a) => sum + a.percentage, 0) / tests)
            : 0;
        const best = tests > 0 ? Math.max(...scopedAttempts.map((a) => a.percentage)) : 0;
        const streak = getActiveDaysStreak(allAttempts);
        const points = completed * 20 + cards * 5 + tests * 15 + avg;
        return { profile: s, completed, cards, tests, avg, best, streak, points };
      })
      .sort((a, b) => {
        const diff = b[sortBy] - a[sortBy];
        return diff !== 0 ? diff : b.points - a.points;
      });
  }, [students, dataByStudent, subjectFilter, sortBy]);

  const filteredLeaderboard = useMemo(() => {
    const q = leaderSearch.trim().toLowerCase();
    if (!q) return leaderboardAll;
    return leaderboardAll.filter(
      (r) =>
        r.profile.name.toLowerCase().includes(q) ||
        r.profile.section.toLowerCase().includes(q)
    );
  }, [leaderboardAll, leaderSearch]);

  const classStats = useMemo(() => {
    const totalQuizzes = leaderboardAll.reduce((s, r) => s + r.tests, 0);
    const totalXp = leaderboardAll.reduce((s, r) => s + r.points, 0);
    const active = leaderboardAll.filter((r) => r.tests > 0);
    const avgClass =
      active.length > 0 ? Math.round(active.reduce((s, r) => s + r.avg, 0) / active.length) : 0;
    return { totalQuizzes, totalXp, avgClass };
  }, [leaderboardAll]);

  const top3 = leaderboardAll.slice(0, 3);
  const editingStudent = editingId ? students.find((s) => s.id === editingId) : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Student profiles and leaderboard"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5 animate-pop-in">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900">Profiles &amp; Leaderboard</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              One unique profile per student · Custom PFP, scores, flashcards &amp; notes saved locally.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close student profiles"
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex p-1 rounded-xl bg-slate-100 w-full">
          <button
            type="button"
            onClick={() => setTab('profiles')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
              tab === 'profiles' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Users className="w-4 h-4" /> Students ({students.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('leaderboard')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
              tab === 'leaderboard' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-500" /> Leaderboard
          </button>
          <button
            type="button"
            onClick={() => setTab('scores')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
              tab === 'scores' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            Scores ({attempts.length})
          </button>
        </div>

        {formError && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex flex-wrap items-center justify-between gap-2">
            <span>{formError}</span>
            {duplicateMatch && (
              <button
                type="button"
                onClick={() => {
                  onSwitchStudent(duplicateMatch.id);
                  setDuplicateMatch(null);
                  setFormError(null);
                }}
                className="font-semibold text-[#0284C7] hover:underline cursor-pointer"
              >
                Switch to {duplicateMatch.name} →
              </button>
            )}
          </div>
        )}

        {/* TAB 1: PROFILES & PFP */}
        {tab === 'profiles' && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              {students.map((s) => {
                const active = s.id === activeStudentId;
                const isEditing = editingId === s.id;
                return (
                  <div
                    key={s.id}
                    className={`rounded-xl border transition-colors ${
                      active ? 'border-[#0284C7] bg-sky-50/60' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between p-3 gap-2">
                      <button
                        type="button"
                        onClick={() => onSwitchStudent(s.id)}
                        className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer text-left"
                      >
                        <StudentAvatar student={s} size="md" className="ring-2 ring-white shadow-sm" />
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-900 truncate">{s.name}</div>
                          <div className="text-xs text-slate-500 truncate">{s.section}</div>
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditor(s)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <Camera className="w-3.5 h-3.5" /> {isEditing ? 'Done' : 'Edit Profile'}
                        </button>
                        {students.length > 1 && onDeleteStudent && (
                          <button
                            type="button"
                            onClick={() => onDeleteStudent(s.id)}
                            aria-label={`Remove profile ${s.name}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        {active && (
                          <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0284C7] pl-0.5">
                            <Check className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                    </div>

                    {isEditing && editingStudent && (
                      <div className="px-3.5 pb-3.5 pt-3 border-t border-slate-200/70 space-y-3 bg-white/90 rounded-b-xl">
                        {/* Name & Section */}
                        <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-2">
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            aria-label="Edit student name"
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                          />
                          <input
                            type="text"
                            value={editSection}
                            onChange={(e) => setEditSection(e.target.value)}
                            aria-label="Edit student section"
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveNameSection(s)}
                            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                          >
                            Save
                          </button>
                        </div>

                        {/* Photo PFP */}
                        <div className="flex flex-wrap items-center gap-3">
                          <StudentAvatar student={editingStudent} size="lg" className="ring-2 ring-sky-200" />
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => editPhotoInputRef.current?.click()}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0284C7] text-white text-xs font-semibold hover:bg-[#0369A1] cursor-pointer"
                            >
                              <Camera className="w-3.5 h-3.5" /> Upload PFP
                            </button>
                            <input
                              ref={editPhotoInputRef}
                              type="file"
                              accept="image/png,image/jpeg,image/webp"
                              onChange={(e) => handleEditPhotoUpload(s.id, e)}
                              className="sr-only"
                            />
                            {(editingStudent.avatarDataUrl || editingStudent.avatarEmoji) && (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateStudent(s.id, { avatarDataUrl: undefined, avatarEmoji: undefined })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                              >
                                Use Initial
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[11px] font-medium text-slate-500">Mascot badge:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {PRESET_AVATAR_EMOJIS.map((emoji) => (
                              <button
                                key={emoji}
                                type="button"
                                onClick={() => {
                                  sfx.playTap();
                                  onUpdateStudent(s.id, { avatarEmoji: emoji, avatarDataUrl: undefined });
                                }}
                                className={`w-8 h-8 rounded-lg text-base flex items-center justify-center border cursor-pointer transition-transform hover:scale-110 ${
                                  editingStudent.avatarEmoji === emoji
                                    ? 'border-[#0284C7] bg-sky-50'
                                    : 'border-slate-200 bg-white'
                                }`}
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-medium text-slate-500 mr-1">Color:</span>
                          {AVATAR_COLORS.map((hex) => (
                            <button
                              key={hex}
                              type="button"
                              aria-label={`Choose color ${hex}`}
                              onClick={() => onUpdateStudent(s.id, { avatarColor: hex })}
                              className={`w-5 h-5 rounded-full cursor-pointer border-2 ${
                                editingStudent.avatarColor === hex ? 'border-slate-900 scale-110' : 'border-transparent'
                              }`}
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Add New Unique Student */}
            <form onSubmit={handleAdd} className="pt-4 border-t border-slate-100 space-y-3">
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Add a New Student</h4>
                <p className="text-[11px] text-slate-500">
                  Each student name can only have one profile (duplicate names are blocked automatically).
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => newPhotoInputRef.current?.click()}
                  title="Upload profile picture"
                  className="relative group cursor-pointer shrink-0"
                >
                  <StudentAvatar
                    student={{
                      name: name.trim() || 'S',
                      avatarColor: color,
                      avatarDataUrl: newPhoto,
                      avatarEmoji: newEmoji,
                    }}
                    size="lg"
                    className="ring-2 ring-slate-200"
                  />
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-sm group-hover:bg-[#0284C7]">
                    <Camera className="w-3 h-3" />
                  </span>
                </button>
                <input
                  ref={newPhotoInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleNewPhotoUpload}
                  className="sr-only"
                />

                <div className="grid sm:grid-cols-2 gap-2.5 flex-1">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setDuplicateMatch(null);
                      setFormError(null);
                    }}
                    placeholder="Unique student name"
                    aria-label="New student name"
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                  <input
                    type="text"
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    placeholder="Class 7 - B"
                    aria-label="New student section"
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {PRESET_AVATAR_EMOJIS.slice(0, 8).map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => {
                      setNewEmoji(emoji);
                      setNewPhoto(undefined);
                    }}
                    className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center border cursor-pointer ${
                      newEmoji === emoji ? 'border-[#0284C7] bg-sky-50' : 'border-slate-200 bg-white'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {AVATAR_COLORS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      aria-label={`Choose avatar color ${hex}`}
                      onClick={() => setColor(hex)}
                      className={`w-6 h-6 rounded-full cursor-pointer border-2 ${
                        color === hex ? 'border-slate-900 scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Create Profile
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: IMPROVED LEADERBOARD */}
        {tab === 'leaderboard' && (
          <div className="space-y-4">
            {/* Class Snapshot KPIs */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-center">
                <div className="text-[11px] font-medium text-slate-500">Total XP</div>
                <div className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {classStats.totalXp}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-center">
                <div className="text-[11px] font-medium text-slate-500">Quizzes Taken</div>
                <div className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {classStats.totalQuizzes}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-center">
                <div className="text-[11px] font-medium text-slate-500">Avg Score</div>
                <div className="font-mono text-base font-bold text-emerald-700 tabular-nums">
                  {classStats.avgClass > 0 ? `${classStats.avgClass}%` : '—'}
                </div>
              </div>
            </div>

            {/* Subject Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSubjectFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                  subjectFilter === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                All Subjects
              </button>
              {SUBJECTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSubjectFilter(s.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                    subjectFilter === s.id
                      ? 'text-white border-transparent'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                  style={subjectFilter === s.id ? { backgroundColor: s.accentHex } : undefined}
                >
                  {s.name}
                </button>
              ))}
            </div>

            {/* Top 3 Podium */}
            {top3.length > 0 && (
              <div className="grid grid-cols-3 gap-2.5 items-end pt-2">
                {[1, 0, 2].map((rankIdx) => {
                  const row = top3[rankIdx];
                  if (!row) return <div key={rankIdx} />;
                  const isFirst = rankIdx === 0;
                  const isSecond = rankIdx === 1;
                  const ringCls = isFirst
                    ? 'ring-amber-400'
                    : isSecond
                      ? 'ring-slate-300'
                      : 'ring-amber-700/50';
                  const pedestalCls = isFirst
                    ? 'bg-gradient-to-b from-amber-50 to-amber-100/70 border-amber-200 pt-5 pb-3.5'
                    : isSecond
                      ? 'bg-slate-50 border-slate-200 pt-3.5 pb-2.5'
                      : 'bg-orange-50/60 border-orange-200/80 pt-3 pb-2';

                  return (
                    <div
                      key={row.profile.id}
                      className={`flex flex-col items-center text-center rounded-2xl border px-2 ${pedestalCls}`}
                    >
                      <div className="relative mb-1.5">
                        <StudentAvatar
                          student={row.profile}
                          size={isFirst ? 'xl' : 'lg'}
                          className={`ring-3 ${ringCls} shadow-sm`}
                        />
                        <span
                          className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center shadow-sm text-white ${
                            isFirst ? 'bg-amber-500' : isSecond ? 'bg-slate-500' : 'bg-amber-700'
                          }`}
                        >
                          {isFirst ? <Crown className="w-3.5 h-3.5" /> : <Medal className="w-3.5 h-3.5" />}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-slate-900 truncate max-w-full">
                        {row.profile.name}
                      </div>
                      <div className="text-[11px] font-mono font-bold text-sky-700 tabular-nums">
                        {row.points} XP
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5 tabular-nums">
                        #{rankIdx + 1} · {row.tests > 0 ? `${row.avg}% avg` : `${row.completed} ch`}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Search & Sort Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              {students.length > 2 ? (
                <div className="relative flex-1 min-w-[140px]">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={leaderSearch}
                    onChange={(e) => setLeaderSearch(e.target.value)}
                    placeholder="Find student…"
                    aria-label="Filter leaderboard"
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
              ) : (
                <span className="text-xs font-medium text-slate-500">Sort by:</span>
              )}

              <div className="inline-flex flex-wrap gap-1">
                {(
                  [
                    ['points', 'XP'],
                    ['avg', 'Avg %'],
                    ['best', 'Best %'],
                    ['tests', 'Quizzes'],
                    ['completed', 'Chapters'],
                    ['cards', 'Cards'],
                  ] as Array<[SortKey, string]>
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSortBy(key)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                      sortBy === key
                        ? 'bg-[#0284C7] text-white border-[#0284C7]'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Detailed Ranked Rows with Next-Tier Progress Bar */}
            <div className="space-y-2">
              {filteredLeaderboard.length === 0 && (
                <div className="p-6 rounded-xl border border-dashed border-slate-200 text-center text-sm text-slate-500">
                  No students match &ldquo;{leaderSearch.trim()}&rdquo;. Try clearing your search.
                </div>
              )}
              {filteredLeaderboard.map((row, idx) => {
                const { current, next, pctToNext } = getTierInfo(row.points);
                const isYou = row.profile.id === activeStudentId;
                return (
                  <div
                    key={row.profile.id}
                    className={`p-3 rounded-xl border space-y-2 tabular-nums ${
                      isYou ? 'border-[#0284C7] bg-sky-50/50' : 'border-slate-200/80 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-xs font-bold text-slate-400 w-5 text-center shrink-0">
                          #{idx + 1}
                        </span>
                        <StudentAvatar student={row.profile} size="sm" />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-sm text-slate-900 truncate">
                              {row.profile.name}
                            </span>
                            {isYou && (
                              <span className="text-[10px] font-bold text-[#0284C7]">You</span>
                            )}
                            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${current.colorClass}`}>
                              {current.label}
                            </span>
                            {row.streak > 0 && (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-orange-600">
                                <Flame className="w-3 h-3" /> {row.streak}d
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {row.completed} ch · {row.cards} cards · {row.tests} quiz{row.tests === 1 ? '' : 'zes'}
                            {row.tests > 0 ? ` · ${row.avg}% avg · ${row.best}% best` : ''}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="font-mono text-sm font-bold text-sky-700">{row.points} XP</div>
                        {next && (
                          <div className="text-[10px] text-slate-400">
                            {next.min - row.points} to {next.label}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pctToNext}%`, backgroundColor: current.barColor }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {students.length === 1 && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
                <span>Invite a classmate or sibling to add their single profile and compete here!</span>
                <button
                  type="button"
                  onClick={() => setTab('profiles')}
                  className="font-semibold text-amber-900 underline cursor-pointer"
                >
                  Add Student
                </button>
              </div>
            )}

            <p className="text-[11px] text-slate-500 text-center">
              XP: +20 / chapter · +15 / quiz · +5 / card mastered · +avg score %
            </p>
          </div>
        )}

        {/* TAB 3: RECENT SCORES */}
        {tab === 'scores' && (
          <div className="space-y-2.5">
            {attempts.length === 0 ? (
              <div className="text-center py-8 text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                No quizzes taken yet! Finish any chapter test, balanced mix, or PDF quiz to see your scores here.
              </div>
            ) : (
              <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                {attempts.slice(0, 20).map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between text-xs py-2.5 px-3.5 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <span className="font-medium text-slate-800 truncate pr-2">{a.title}</span>
                    <span
                      className={`font-mono font-semibold tabular-nums shrink-0 ${
                        a.percentage >= 75
                          ? 'text-emerald-700'
                          : a.percentage >= 50
                            ? 'text-amber-700'
                            : 'text-rose-700'
                      }`}
                    >
                      {a.score}/{a.total} ({a.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
