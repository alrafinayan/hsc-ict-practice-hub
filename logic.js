/**
 * HSC ICT Practice Hub — pure logic.
 * UMD-style: works in the browser (window.ICTLogic) and in Node
 * (module.exports) so the same code can be unit-tested with node:test.
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.ICTLogic = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function isPlainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function clamp(value, min, max) {
    var n = Number(value);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function percentage(part, total) {
    var t = Number(total);
    if (!Number.isFinite(t) || t <= 0) return 0;
    return Math.round((Number(part) / t) * 1000) / 10;
  }

  /** Bangladeshi HSC-style letter grade for a percentage. */
  function gradeForPercent(percent) {
    var p = clamp(percent, 0, 100);
    if (p >= 80) return { grade: 'A+', point: 5.0, label: 'Outstanding' };
    if (p >= 70) return { grade: 'A', point: 4.0, label: 'Excellent' };
    if (p >= 60) return { grade: 'A-', point: 3.5, label: 'Very good' };
    if (p >= 50) return { grade: 'B', point: 3.0, label: 'Good' };
    if (p >= 40) return { grade: 'C', point: 2.0, label: 'Average' };
    if (p >= 33) return { grade: 'D', point: 1.0, label: 'Pass — keep practising' };
    return { grade: 'F', point: 0.0, label: 'Not yet — review and retry' };
  }

  /**
   * Fisher–Yates shuffle. `rng` is injectable so tests (and exam
   * selection) can be deterministic; defaults to Math.random.
   * Never mutates the input array.
   */
  function shuffle(items, rng) {
    var random = typeof rng === 'function' ? rng : Math.random;
    var out = (items || []).slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  /** Deterministic PRNG (mulberry32) — handy for seeded shuffles/tests. */
  function seededRng(seed) {
    var state = (Number(seed) || 0) >>> 0;
    return function () {
      state = (state + 0x6d2b79f5) >>> 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * Filter questions by chapter ('all' or a chapter number), free-text
   * search (question, topic and options), and/or bookmarked-only.
   */
  function filterQuestions(questions, options) {
    var opts = options || {};
    var chapter = opts.chapter === undefined ? 'all' : opts.chapter;
    var search = String(opts.search || '').trim().toLowerCase();
    var bookmarks = Array.isArray(opts.bookmarks) ? opts.bookmarks : [];
    return (questions || []).filter(function (q) {
      if (chapter !== 'all' && Number(q.chapter) !== Number(chapter)) return false;
      if (opts.bookmarkedOnly && bookmarks.indexOf(q.id) === -1) return false;
      if (search) {
        var haystack = [q.question, q.topic, (q.options || []).join(' ')]
          .join(' ')
          .toLowerCase();
        if (haystack.indexOf(search) === -1) return false;
      }
      return true;
    });
  }

  /**
   * Pick questions for an exam: filter first, shuffle, then take `limit`
   * (all of them when limit is missing/invalid or larger than the pool).
   */
  function selectQuestions(questions, options) {
    var opts = options || {};
    var pool = shuffle(filterQuestions(questions, opts), opts.rng);
    var limit = Number(opts.limit);
    if (!Number.isFinite(limit) || limit <= 0) return pool;
    return pool.slice(0, Math.floor(limit));
  }

  /**
   * Score an answer set. `answers` maps question id -> chosen option index.
   * Missing answers count as skipped, never as wrong.
   */
  function scoreExam(questions, answers) {
    var given = isPlainObject(answers) ? answers : {};
    var details = (questions || []).map(function (q) {
      var has = Object.prototype.hasOwnProperty.call(given, q.id) &&
        given[q.id] !== null && given[q.id] !== undefined && given[q.id] !== '';
      var chosen = has ? Number(given[q.id]) : null;
      return {
        id: q.id,
        chapter: q.chapter,
        chosen: chosen,
        correctIndex: q.answer,
        isCorrect: has && chosen === q.answer,
        isSkipped: !has
      };
    });
    var correct = details.filter(function (d) { return d.isCorrect; }).length;
    var skipped = details.filter(function (d) { return d.isSkipped; }).length;
    var total = details.length;
    var wrong = total - correct - skipped;
    var percent = percentage(correct, total);
    return {
      total: total,
      correct: correct,
      wrong: wrong,
      skipped: skipped,
      percent: percent,
      grade: gradeForPercent(percent),
      details: details,
      wrongIds: details.filter(function (d) { return !d.isCorrect && !d.isSkipped; })
        .map(function (d) { return d.id; }),
      skippedIds: details.filter(function (d) { return d.isSkipped; })
        .map(function (d) { return d.id; })
    };
  }

  function emptyProgress() {
    return { attempted: {}, bookmarks: [], notes: {}, examHistory: [] };
  }

  /**
   * Record one practice attempt immutably. `attempted[id]` keeps total
   * attempts, total correct, and whether the latest attempt was correct
   * (the latest result is what "mastery" is based on).
   */
  function recordAttempt(progress, questionId, isCorrect) {
    var base = normalizeProgress(progress);
    var prev = base.attempted[questionId] || { attempts: 0, correct: 0, lastCorrect: false };
    base.attempted[questionId] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      lastCorrect: Boolean(isCorrect)
    };
    return base;
  }

  /** Toggle a bookmark immutably; returns a new array. */
  function toggleBookmark(bookmarks, questionId) {
    var list = Array.isArray(bookmarks) ? bookmarks.slice() : [];
    var idx = list.indexOf(questionId);
    if (idx === -1) list.push(questionId);
    else list.splice(idx, 1);
    return list;
  }

  /**
   * Per-chapter dashboard stats. Mastery = share of the chapter's
   * questions whose latest attempt was correct. Accuracy = correct
   * attempts / all attempts in the chapter.
   */
  function chapterStats(questions, progress) {
    var data = normalizeProgress(progress);
    var byChapter = {};
    (questions || []).forEach(function (q) {
      var key = String(q.chapter);
      if (!byChapter[key]) {
        byChapter[key] = {
          chapter: Number(q.chapter), total: 0, attempted: 0, mastered: 0,
          attempts: 0, correctAttempts: 0
        };
      }
      var row = byChapter[key];
      row.total += 1;
      var rec = data.attempted[q.id];
      if (rec && rec.attempts > 0) {
        row.attempted += 1;
        row.attempts += rec.attempts;
        row.correctAttempts += rec.correct;
        if (rec.lastCorrect) row.mastered += 1;
      }
    });
    return Object.keys(byChapter)
      .sort(function (a, b) { return Number(a) - Number(b); })
      .map(function (key) {
        var row = byChapter[key];
        row.masteryPercent = percentage(row.mastered, row.total);
        row.coveragePercent = percentage(row.attempted, row.total);
        row.accuracyPercent = percentage(row.correctAttempts, row.attempts);
        return row;
      });
  }

  function overallStats(questions, progress) {
    var rows = chapterStats(questions, progress);
    var sum = rows.reduce(function (acc, r) {
      acc.total += r.total;
      acc.attempted += r.attempted;
      acc.mastered += r.mastered;
      acc.attempts += r.attempts;
      acc.correctAttempts += r.correctAttempts;
      return acc;
    }, { total: 0, attempted: 0, mastered: 0, attempts: 0, correctAttempts: 0 });
    sum.masteryPercent = percentage(sum.mastered, sum.total);
    sum.coveragePercent = percentage(sum.attempted, sum.total);
    sum.accuracyPercent = percentage(sum.correctAttempts, sum.attempts);
    sum.grade = gradeForPercent(sum.masteryPercent);
    return sum;
  }

  /**
   * Validate + sanitise an arbitrary value into a safe progress object.
   * Anything malformed is dropped rather than trusted — this is what
   * imported JSON goes through before it can touch local state.
   */
  function normalizeProgress(value) {
    var out = emptyProgress();
    if (!isPlainObject(value)) return out;
    if (isPlainObject(value.attempted)) {
      Object.keys(value.attempted).forEach(function (id) {
        var rec = value.attempted[id];
        if (!isPlainObject(rec)) return;
        var attempts = Math.max(0, Math.floor(Number(rec.attempts) || 0));
        var correct = Math.min(attempts, Math.max(0, Math.floor(Number(rec.correct) || 0)));
        if (attempts > 0) {
          out.attempted[String(id)] = {
            attempts: attempts,
            correct: correct,
            lastCorrect: Boolean(rec.lastCorrect)
          };
        }
      });
    }
    if (Array.isArray(value.bookmarks)) {
      value.bookmarks.forEach(function (id) {
        var key = String(id);
        if (out.bookmarks.indexOf(key) === -1) out.bookmarks.push(key);
      });
    }
    if (isPlainObject(value.notes)) {
      Object.keys(value.notes).forEach(function (chapter) {
        if (typeof value.notes[chapter] === 'string') {
          out.notes[String(chapter)] = value.notes[chapter].slice(0, 5000);
        }
      });
    }
    if (Array.isArray(value.examHistory)) {
      out.examHistory = value.examHistory
        .filter(isPlainObject)
        .slice(-50)
        .map(function (entry) {
          return {
            date: typeof entry.date === 'string' ? entry.date : '',
            total: Math.max(0, Math.floor(Number(entry.total) || 0)),
            correct: Math.max(0, Math.floor(Number(entry.correct) || 0)),
            percent: clamp(entry.percent, 0, 100)
          };
        });
    }
    return out;
  }

  function validateProgress(value) {
    if (!isPlainObject(value)) {
      return { ok: false, error: 'Progress data must be a JSON object.' };
    }
    var known = ['attempted', 'bookmarks', 'notes', 'examHistory'];
    var hasKnown = known.some(function (k) {
      return Object.prototype.hasOwnProperty.call(value, k);
    });
    if (!hasKnown) {
      return { ok: false, error: 'No recognised progress fields found in this file.' };
    }
    return { ok: true, progress: normalizeProgress(value) };
  }

  /**
   * Merge imported progress into existing progress without losing work:
   * attempts keep the larger counts, bookmarks union, imported notes win
   * only when non-empty, exam histories combine (capped at 50).
   */
  function mergeProgress(existing, imported) {
    var a = normalizeProgress(existing);
    var b = normalizeProgress(imported);
    var merged = emptyProgress();
    var ids = {};
    Object.keys(a.attempted).concat(Object.keys(b.attempted)).forEach(function (id) {
      ids[id] = true;
    });
    Object.keys(ids).forEach(function (id) {
      var x = a.attempted[id];
      var y = b.attempted[id];
      if (x && y) {
        merged.attempted[id] = {
          attempts: Math.max(x.attempts, y.attempts),
          correct: Math.max(x.correct, y.correct),
          lastCorrect: y.attempts >= x.attempts ? y.lastCorrect : x.lastCorrect
        };
      } else {
        merged.attempted[id] = x || y;
      }
    });
    merged.bookmarks = a.bookmarks.slice();
    b.bookmarks.forEach(function (id) {
      if (merged.bookmarks.indexOf(id) === -1) merged.bookmarks.push(id);
    });
    merged.notes = Object.assign({}, a.notes);
    Object.keys(b.notes).forEach(function (chapter) {
      if (b.notes[chapter].trim()) merged.notes[chapter] = b.notes[chapter];
    });
    merged.examHistory = a.examHistory.concat(b.examHistory).slice(-50);
    return merged;
  }

  /** Seconds -> "MM:SS" (hours shown only when needed). */
  function formatTime(totalSeconds) {
    var s = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    return h > 0 ? h + ':' + pad(m) + ':' + pad(sec) : pad(m) + ':' + pad(sec);
  }

  return {
    clamp: clamp,
    percentage: percentage,
    gradeForPercent: gradeForPercent,
    shuffle: shuffle,
    seededRng: seededRng,
    filterQuestions: filterQuestions,
    selectQuestions: selectQuestions,
    scoreExam: scoreExam,
    emptyProgress: emptyProgress,
    recordAttempt: recordAttempt,
    toggleBookmark: toggleBookmark,
    chapterStats: chapterStats,
    overallStats: overallStats,
    normalizeProgress: normalizeProgress,
    validateProgress: validateProgress,
    mergeProgress: mergeProgress,
    formatTime: formatTime
  };
});
