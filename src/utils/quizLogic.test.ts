import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateStudentOverview, formatDuration, scoreQuiz } from './quizLogic';
import type { QuizQuestion } from '../types';

const sampleQuestions: QuizQuestion[] = [
  { id: 'q1', question: 'Q1', options: ['a', 'b', 'c', 'd'], correctIndex: 1, explanation: 'e1' },
  { id: 'q2', question: 'Q2', options: ['a', 'b', 'c', 'd'], correctIndex: 0, explanation: 'e2' },
  { id: 'q3', question: 'Q3', options: ['a', 'b', 'c', 'd'], correctIndex: 3, explanation: 'e3' },
  { id: 'q4', question: 'Q4', options: ['a', 'b', 'c', 'd'], correctIndex: 2, explanation: 'e4' },
];

test('scoreQuiz computes score, percentage, grade, and question buckets accurately', () => {
  const result = scoreQuiz(sampleQuestions, { q1: 1, q2: 0, q3: 3 });
  assert.equal(result.score, 3);
  assert.equal(result.total, 4);
  assert.equal(result.answeredCount, 3);
  assert.equal(result.percentage, 75);
  assert.equal(result.gradeLabel, 'Great Work');
  assert.deepEqual(result.correctIds, ['q1', 'q2', 'q3']);
  assert.deepEqual(result.wrongIds, ['q4']);
});

test('formatDuration renders mm:ss correctly', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(65), '1:05');
  assert.equal(formatDuration(602), '10:02');
});

test('calculateStudentOverview aggregates mastered cards and progress', () => {
  const stats = calculateStudentOverview(
    [
      { percentage: 80, score: 8, total: 10 },
      { percentage: 100, score: 10, total: 10 },
    ],
    { ch1: ['f1', 'f2'], ch2: ['f1'] },
    10,
    ['ch1', 'ch2', 'ch3']
  );
  assert.equal(stats.testsTaken, 2);
  assert.equal(stats.averagePercentage, 90);
  assert.equal(stats.flashcardsMastered, 3);
  assert.equal(stats.completedChapters, 3);
  assert.equal(stats.syllabusProgress, 30);
});
