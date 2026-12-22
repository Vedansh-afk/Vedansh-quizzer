import type { QuizQuestion } from '../types';

export interface QuizScoreResult {
  score: number;
  total: number;
  percentage: number;
  answeredCount: number;
  correctIds: string[];
  wrongIds: string[];
  gradeLabel: string;
}

export function scoreQuiz(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): QuizScoreResult {
  const total = questions.length;
  let score = 0;
  let answeredCount = 0;
  const correctIds: string[] = [];
  const wrongIds: string[] = [];

  for (const q of questions) {
    const picked = selectedAnswers[q.id];
    if (typeof picked === 'number') {
      answeredCount += 1;
      if (picked === q.correctIndex) {
        score += 1;
        correctIds.push(q.id);
      } else {
        wrongIds.push(q.id);
      }
    } else {
      wrongIds.push(q.id);
    }
  }

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  let gradeLabel = 'Keep Practicing';
  if (percentage >= 90) gradeLabel = 'Outstanding';
  else if (percentage >= 75) gradeLabel = 'Great Work';
  else if (percentage >= 50) gradeLabel = 'Good Effort';

  return { score, total, percentage, answeredCount, correctIds, wrongIds, gradeLabel };
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export function calculateStudentOverview(
  attempts: Array<{ percentage: number; score: number; total: number }>,
  masteredMap: Record<string, string[]>,
  totalChapters: number,
  readChapters: string[]
) {
  const testsTaken = attempts.length;
  const averagePercentage =
    testsTaken > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / testsTaken)
      : 0;
  const flashcardsMastered = Object.values(masteredMap).reduce((sum, list) => sum + list.length, 0);
  const completedChapters = readChapters.length;
  const syllabusProgress =
    totalChapters > 0 ? Math.min(100, Math.round((completedChapters / totalChapters) * 100)) : 0;

  return {
    testsTaken,
    averagePercentage,
    flashcardsMastered,
    completedChapters,
    syllabusProgress,
  };
}
