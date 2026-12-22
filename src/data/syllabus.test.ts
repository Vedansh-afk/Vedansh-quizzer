import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CHAPTERS, CHAPTERS_BY_SUBJECT, buildMixedQuizQuestions } from './syllabus.ts';
import { ALL_LONG_NOTES } from './longNotes/index.ts';

test('all 6 subjects exist with complete official NCERT Part 1 & 2 chapters, long notes, expanded flashcards, and 10 MCQs each', () => {
  assert.equal(ALL_CHAPTERS.length, 87, 'Should include all 87 official NCERT Class 7 chapters');

  const expectedCounts = {
    maths: 15,
    science: 12,
    sst: 20,
    sanskrit: 15,
    english: 15,
    hindi: 10,
  } as const;

  for (const [subject, expected] of Object.entries(expectedCounts)) {
    const list = CHAPTERS_BY_SUBJECT[subject as keyof typeof expectedCounts];
    assert.equal(list.length, expected, `${subject} should have exactly ${expected} chapters`);
    for (const ch of list) {
      assert.equal(ch.questions.length, 10, `${ch.id} should have exactly 10 quiz questions`);
      assert.ok(ch.slides.length >= 6, `${ch.id} should have at least 6 inbuilt slides`);
      assert.ok(ch.slides.every((s) => Boolean(s.speakerNote)), `${ch.id} slides should have speaker notes`);
      assert.ok(ch.flashcards.length >= 8, `${ch.id} should have expanded flashcards (at least 8)`);
      assert.ok(ch.notes.length >= 3, `${ch.id} should have rich long notes (at least 3 sections)`);
      assert.ok(ALL_LONG_NOTES[ch.id], `${ch.id} should have an entry in ALL_LONG_NOTES`);
      for (const q of ch.questions) {
        assert.equal(q.options.length, 4, `${q.id} should have 4 options`);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `${q.id} valid correctIndex`);
      }
    }
  }
});

test('all chapter IDs are globally unique and mixed quiz supports 10/20/30 questions', () => {
  const ids = ALL_CHAPTERS.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, 'Chapter IDs must be unique');
  assert.equal(buildMixedQuizQuestions('all', 10).length, 10);
  assert.equal(buildMixedQuizQuestions('all', 20).length, 20);
  assert.equal(buildMixedQuizQuestions('all', 30).length, 30);
});
