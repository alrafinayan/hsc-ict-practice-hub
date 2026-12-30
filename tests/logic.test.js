'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logic.js');

const QUESTIONS = [
  { id: 'a', chapter: 1, topic: 'Binary', question: 'Binary of 13?', options: ['1011', '1101'], answer: 1 },
  { id: 'b', chapter: 1, topic: 'Gates', question: 'AND gate output?', options: ['Any 1', 'All 1'], answer: 1 },
  { id: 'c', chapter: 3, topic: 'HTML', question: 'Hyperlink tag?', options: ['<a>', '<p>'], answer: 0 },
  { id: 'd', chapter: 3, topic: 'Lists', question: 'Ordered list tag?', options: ['<ul>', '<ol>'], answer: 1 }
];

test('percentage handles normal values and zero totals', () => {
  assert.equal(L.percentage(1, 4), 25);
  assert.equal(L.percentage(1, 3), 33.3);
  assert.equal(L.percentage(5, 0), 0);
});

test('gradeForPercent maps HSC grade bands', () => {
  assert.equal(L.gradeForPercent(85).grade, 'A+');
  assert.equal(L.gradeForPercent(80).grade, 'A+');
  assert.equal(L.gradeForPercent(72).grade, 'A');
  assert.equal(L.gradeForPercent(33).grade, 'D');
  assert.equal(L.gradeForPercent(32).grade, 'F');
  assert.equal(L.gradeForPercent(150).grade, 'A+'); // clamped
});

test('shuffle is deterministic with a seeded rng and does not mutate input', () => {
  const input = [1, 2, 3, 4, 5, 6, 7, 8];
  const a = L.shuffle(input, L.seededRng(42));
  const b = L.shuffle(input, L.seededRng(42));
  assert.deepEqual(a, b);
  assert.deepEqual(input, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual([...a].sort((x, y) => x - y), input);
});

test('filterQuestions filters by chapter, search text and bookmarks', () => {
  assert.deepEqual(L.filterQuestions(QUESTIONS, { chapter: 1 }).map(q => q.id), ['a', 'b']);
  assert.deepEqual(L.filterQuestions(QUESTIONS, { chapter: 'all' }).length, 4);
  assert.deepEqual(L.filterQuestions(QUESTIONS, { search: 'hyperlink' }).map(q => q.id), ['c']);
  assert.deepEqual(L.filterQuestions(QUESTIONS, { search: 'BINARY' }).map(q => q.id), ['a']);
  assert.deepEqual(
    L.filterQuestions(QUESTIONS, { bookmarkedOnly: true, bookmarks: ['b', 'd'] }).map(q => q.id),
    ['b', 'd']
  );
  assert.deepEqual(L.filterQuestions(QUESTIONS, { chapter: 3, search: 'ordered' }).map(q => q.id), ['d']);
});

test('selectQuestions respects limit and chapter pool size', () => {
  const picked = L.selectQuestions(QUESTIONS, { limit: 2, rng: L.seededRng(7) });
  assert.equal(picked.length, 2);
  // Asking for more than a chapter holds returns the whole chapter.
  assert.equal(L.selectQuestions(QUESTIONS, { chapter: 1, limit: 25 }).length, 2);
  assert.equal(L.selectQuestions(QUESTIONS, {}).length, 4);
});

test('scoreExam counts correct, wrong and skipped separately', () => {
  const result = L.scoreExam(QUESTIONS, { a: 1, b: 0, c: 0 }); // d skipped
  assert.equal(result.total, 4);
  assert.equal(result.correct, 2);
  assert.equal(result.wrong, 1);
  assert.equal(result.skipped, 1);
  assert.equal(result.percent, 50);
  assert.equal(result.grade.grade, 'B');
  assert.deepEqual(result.wrongIds, ['b']);
  assert.deepEqual(result.skippedIds, ['d']);
});

test('scoreExam with no answers is all skipped, not all wrong', () => {
  const result = L.scoreExam(QUESTIONS, {});
  assert.equal(result.correct, 0);
  assert.equal(result.wrong, 0);
  assert.equal(result.skipped, 4);
  assert.equal(result.percent, 0);
});

test('recordAttempt accumulates attempts and tracks the latest result', () => {
  let p = L.emptyProgress();
  p = L.recordAttempt(p, 'a', true);
  p = L.recordAttempt(p, 'a', false);
  assert.deepEqual(p.attempted.a, { attempts: 2, correct: 1, lastCorrect: false });
  p = L.recordAttempt(p, 'a', true);
  assert.deepEqual(p.attempted.a, { attempts: 3, correct: 2, lastCorrect: true });
});

test('toggleBookmark adds, removes and never mutates the original', () => {
  const start = ['a'];
  const added = L.toggleBookmark(start, 'b');
  assert.deepEqual(added, ['a', 'b']);
  assert.deepEqual(start, ['a']);
  assert.deepEqual(L.toggleBookmark(added, 'a'), ['b']);
  assert.deepEqual(L.toggleBookmark(null, 'x'), ['x']);
});

test('chapterStats computes mastery, coverage and accuracy per chapter', () => {
  let p = L.emptyProgress();
  p = L.recordAttempt(p, 'a', true);   // ch1 mastered
  p = L.recordAttempt(p, 'b', false);  // ch1 attempted, not mastered
  p = L.recordAttempt(p, 'b', true);   // now mastered too
  const rows = L.chapterStats(QUESTIONS, p);
  const ch1 = rows.find(r => r.chapter === 1);
  const ch3 = rows.find(r => r.chapter === 3);
  assert.equal(ch1.total, 2);
  assert.equal(ch1.attempted, 2);
  assert.equal(ch1.mastered, 2);
  assert.equal(ch1.masteryPercent, 100);
  assert.equal(ch1.accuracyPercent, 66.7); // 2 correct of 3 attempts
  assert.equal(ch3.masteryPercent, 0);
  assert.equal(ch3.coveragePercent, 0);
});

test('overallStats aggregates across chapters', () => {
  let p = L.emptyProgress();
  p = L.recordAttempt(p, 'a', true);
  p = L.recordAttempt(p, 'c', true);
  const overall = L.overallStats(QUESTIONS, p);
  assert.equal(overall.total, 4);
  assert.equal(overall.mastered, 2);
  assert.equal(overall.masteryPercent, 50);
  assert.equal(overall.accuracyPercent, 100);
});

test('normalizeProgress sanitises malformed imported data', () => {
  const cleaned = L.normalizeProgress({
    attempted: {
      a: { attempts: 3, correct: 9, lastCorrect: 1 }, // correct capped at attempts
      b: 'garbage',
      c: { attempts: 0, correct: 0, lastCorrect: false } // dropped: no attempts
    },
    bookmarks: ['a', 'a', 42],
    notes: { 1: 'keep me', 2: 123 },
    examHistory: [{ date: '2026-12-30', total: 25, correct: 20, percent: 80 }, 'junk']
  });
  assert.deepEqual(cleaned.attempted.a, { attempts: 3, correct: 3, lastCorrect: true });
  assert.equal(cleaned.attempted.b, undefined);
  assert.equal(cleaned.attempted.c, undefined);
  assert.deepEqual(cleaned.bookmarks, ['a', '42']);
  assert.deepEqual(cleaned.notes, { 1: 'keep me' });
  assert.equal(cleaned.examHistory.length, 1);
  assert.deepEqual(L.normalizeProgress(null), L.emptyProgress());
  assert.deepEqual(L.normalizeProgress('nope'), L.emptyProgress());
});

test('validateProgress rejects non-progress JSON', () => {
  assert.equal(L.validateProgress(null).ok, false);
  assert.equal(L.validateProgress([1, 2]).ok, false);
  assert.equal(L.validateProgress({ hello: 'world' }).ok, false);
  assert.equal(L.validateProgress({ bookmarks: [] }).ok, true);
});

test('mergeProgress keeps the best of both sides without losing work', () => {
  const existing = {
    attempted: { a: { attempts: 2, correct: 1, lastCorrect: false } },
    bookmarks: ['a'],
    notes: { 1: 'my note', 2: 'keep this' },
    examHistory: [{ date: '2026-12-01', total: 10, correct: 5, percent: 50 }]
  };
  const imported = {
    attempted: {
      a: { attempts: 5, correct: 4, lastCorrect: true },
      b: { attempts: 1, correct: 1, lastCorrect: true }
    },
    bookmarks: ['b', 'a'],
    notes: { 1: 'imported note', 2: '   ' },
    examHistory: [{ date: '2026-12-02', total: 25, correct: 20, percent: 80 }]
  };
  const merged = L.mergeProgress(existing, imported);
  assert.deepEqual(merged.attempted.a, { attempts: 5, correct: 4, lastCorrect: true });
  assert.deepEqual(merged.attempted.b, { attempts: 1, correct: 1, lastCorrect: true });
  assert.deepEqual(merged.bookmarks, ['a', 'b']);
  assert.equal(merged.notes[1], 'imported note');
  assert.equal(merged.notes[2], 'keep this'); // blank import does not erase
  assert.equal(merged.examHistory.length, 2);
});

test('formatTime renders MM:SS and hours when needed', () => {
  assert.equal(L.formatTime(0), '00:00');
  assert.equal(L.formatTime(65), '01:05');
  assert.equal(L.formatTime(25 * 60), '25:00');
  assert.equal(L.formatTime(3661), '1:01:01');
  assert.equal(L.formatTime(-5), '00:00');
});
