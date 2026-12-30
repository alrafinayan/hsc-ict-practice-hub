/* HSC ICT Practice Hub — browser app. Pure logic lives in logic.js. */
(function () {
  'use strict';
  var L = window.ICTLogic;
  var STORAGE_KEY = 'hsc-ict-practice-hub-v1';
  var LETTERS = ['A', 'B', 'C', 'D'];

  var CHAPTERS = [
    { id: 1, title: 'Information & Communication Technology: World and Bangladesh Perspective',
      topics: ['Global village & ICT in daily life', 'Virtual reality, AI & robotics', 'Biometrics, bioinformatics & nanotechnology', 'Cloud computing & e-governance'] },
    { id: 2, title: 'Communication Systems and Networking',
      topics: ['Bandwidth, data transmission & media', 'Network types: PAN, LAN, MAN, WAN', 'Topologies: bus, ring, star, mesh', 'Bluetooth, Wi-Fi, WiMAX & optical fibre'] },
    { id: 3, title: 'Number Systems and Digital Devices',
      topics: ['Binary, octal, decimal & hexadecimal', 'Signed numbers & two\u2019s complement', 'Codes: BCD, ASCII, Unicode', 'Logic gates & Boolean algebra'] },
    { id: 4, title: 'Introduction to Web Design and HTML',
      topics: ['Websites, domain, hosting & URL', 'HTML structure and common tags', 'Hyperlinks, images, lists & tables', 'Static vs dynamic websites'] },
    { id: 5, title: 'Programming Language',
      topics: ['C program structure & data types', 'Input/output: printf & scanf', 'Operators and control statements', 'Loops, arrays & functions'] },
    { id: 6, title: 'Database Management System',
      topics: ['Fields, records, tables & keys', 'Primary key & foreign key', 'SQL: SELECT, INSERT, UPDATE, DELETE', 'Sorting, indexing & queries'] }
  ];

  /* 36 MCQs — 6 per chapter. answer = index into options. */
  var QUESTIONS = [
    // ---- Chapter 1 ----
    { id: 'c1q1', chapter: 1, topic: 'ICT basics', question: 'What does ICT stand for?',
      options: ['Information and Computer Technology', 'Information and Communication Technology', 'Internet and Communication Tools', 'Integrated Circuit Technology'], answer: 1,
      explanation: 'ICT = Information and Communication Technology — technologies used to create, store, exchange and use information.' },
    { id: 'c1q2', chapter: 1, topic: 'Global village', question: 'Who introduced the concept of the "global village"?',
      options: ['Bill Gates', 'Tim Berners-Lee', 'Marshall McLuhan', 'Charles Babbage'], answer: 2,
      explanation: 'Canadian philosopher Marshall McLuhan coined "global village" — ICT makes the whole world feel like one small village.' },
    { id: 'c1q3', chapter: 1, topic: 'Biometrics', question: 'Which of the following is a biometric identification method?',
      options: ['Password', 'Fingerprint scan', 'PIN code', 'Security question'], answer: 1,
      explanation: 'Biometrics identifies people by physical traits such as fingerprints, iris patterns, face or voice.' },
    { id: 'c1q4', chapter: 1, topic: 'Virtual reality', question: 'Virtual reality (VR) is best described as:',
      options: ['A printed 3D model', 'A computer-generated simulated environment the user can interact with', 'A faster internet connection', 'A type of database'], answer: 1,
      explanation: 'VR creates an immersive simulated environment, often explored with a headset and sensors.' },
    { id: 'c1q5', chapter: 1, topic: 'Nanotechnology', question: 'One nanometre equals:',
      options: ['10^-3 metre', '10^-6 metre', '10^-9 metre', '10^-12 metre'], answer: 2,
      explanation: 'Nano means one-billionth: 1 nm = 10^-9 m. Nanotechnology works with materials at this scale.' },
    { id: 'c1q6', chapter: 1, topic: 'Cloud computing', question: 'In cloud computing, data and software are mainly stored:',
      options: ['Only on a pen drive', 'On remote servers accessed through the internet', 'Inside the monitor', 'On printed paper'], answer: 1,
      explanation: 'Cloud services run on remote servers; users access storage and software over the internet from any device.' },

    // ---- Chapter 2 ----
    { id: 'c2q1', chapter: 2, topic: 'Bandwidth', question: 'Bandwidth of a communication channel is measured in:',
      options: ['Bytes per second only', 'Bits per second (bps)', 'Hertz per metre', 'Watts'], answer: 1,
      explanation: 'Bandwidth = data transfer capacity per second, measured in bps, Kbps, Mbps or Gbps.' },
    { id: 'c2q2', chapter: 2, topic: 'Network types', question: 'A network covering a single building or campus is a:',
      options: ['WAN', 'MAN', 'LAN', 'PAN'], answer: 2,
      explanation: 'LAN (Local Area Network) covers a small area; MAN covers a city and WAN covers countries/continents.' },
    { id: 'c2q3', chapter: 2, topic: 'Topologies', question: 'In which topology is every computer connected to a central switch or hub?',
      options: ['Bus topology', 'Ring topology', 'Star topology', 'Mesh topology'], answer: 2,
      explanation: 'In star topology all nodes connect to a central device, so one cable failure affects only that node.' },
    { id: 'c2q4', chapter: 2, topic: 'Wireless standards', question: 'Wi-Fi technology is based on which IEEE standard?',
      options: ['IEEE 802.3', 'IEEE 802.11', 'IEEE 802.15', 'IEEE 802.16'], answer: 1,
      explanation: 'Wi-Fi uses IEEE 802.11; WiMAX uses 802.16 and Bluetooth is associated with 802.15.' },
    { id: 'c2q5', chapter: 2, topic: 'Transmission media', question: 'Optical fibre transmits data using:',
      options: ['Electric current in copper', 'Total internal reflection of light', 'Radio waves only', 'Sound waves'], answer: 1,
      explanation: 'Light signals bounce inside the fibre by total internal reflection, giving very high speed and low loss.' },
    { id: 'c2q6', chapter: 2, topic: 'Devices', question: 'A modem\u2019s main job is:',
      options: ['Printing documents', 'Modulation and demodulation of signals', 'Storing files permanently', 'Cooling the CPU'], answer: 1,
      explanation: 'A modem converts digital signals to analogue (modulation) and back (demodulation) for transmission.' },

    // ---- Chapter 3 ----
    { id: 'c3q1', chapter: 3, topic: 'Binary conversion', question: 'The binary equivalent of decimal 13 is:',
      options: ['1011', '1101', '1110', '1001'], answer: 1,
      explanation: '13 = 8 + 4 + 0 + 1, so binary is 1101.' },
    { id: 'c3q2', chapter: 3, topic: 'Hexadecimal', question: 'The hexadecimal equivalent of decimal 255 is:',
      options: ['EF', 'FE', 'FF', 'F0'], answer: 2,
      explanation: '255 = 15×16 + 15, and 15 is F in hex, so 255 = FF.' },
    { id: 'c3q3', chapter: 3, topic: 'Units', question: 'How many bits are there in 1 byte?',
      options: ['4', '8', '16', '1024'], answer: 1,
      explanation: '1 byte = 8 bits; 4 bits form a nibble.' },
    { id: 'c3q4', chapter: 3, topic: 'Logic gates', question: 'An AND gate gives output 1 only when:',
      options: ['Any input is 1', 'All inputs are 1', 'All inputs are 0', 'Inputs are different'], answer: 1,
      explanation: 'AND output is 1 only if every input is 1. OR needs any 1; XOR needs different inputs.' },
    { id: 'c3q5', chapter: 3, topic: 'Codes', question: 'Which code can represent characters of almost all languages of the world?',
      options: ['BCD', 'ASCII', 'Unicode', 'EBCDIC'], answer: 2,
      explanation: 'Unicode assigns a unique number to characters of nearly every writing system, including Bangla.' },
    { id: 'c3q6', chapter: 3, topic: 'Universal gates', question: 'Which gates are called universal gates?',
      options: ['AND and OR', 'NAND and NOR', 'XOR and XNOR', 'NOT and AND'], answer: 1,
      explanation: 'Any Boolean function can be built using only NAND gates, or only NOR gates.' },

    // ---- Chapter 4 ----
    { id: 'c4q1', chapter: 4, topic: 'HTML basics', question: 'HTML stands for:',
      options: ['HyperText Markup Language', 'HighText Machine Language', 'Hyperlink Text Mode Language', 'Home Tool Markup Language'], answer: 0,
      explanation: 'HTML (HyperText Markup Language) structures web page content with tags.' },
    { id: 'c4q2', chapter: 4, topic: 'Hyperlinks', question: 'Which tag creates a hyperlink in HTML?',
      options: ['<link>', '<href>', '<a>', '<url>'], answer: 2,
      explanation: 'The anchor tag <a href="..."> creates a hyperlink to another page or location.' },
    { id: 'c4q3', chapter: 4, topic: 'Images', question: 'Which attribute specifies the image file in an <img> tag?',
      options: ['href', 'src', 'alt', 'link'], answer: 1,
      explanation: 'src gives the image path; alt provides alternative text if the image cannot load.' },
    { id: 'c4q4', chapter: 4, topic: 'Lists', question: 'Which tag creates an ordered (numbered) list?',
      options: ['<ul>', '<li>', '<ol>', '<dl>'], answer: 2,
      explanation: '<ol> = ordered list, <ul> = unordered (bulleted) list, and <li> marks each list item.' },
    { id: 'c4q5', chapter: 4, topic: 'Page structure', question: 'The <title> of a web page is written inside which section?',
      options: ['<body>', '<head>', '<footer>', '<table>'], answer: 1,
      explanation: 'The <title> goes in <head> and appears on the browser tab and in search results.' },
    { id: 'c4q6', chapter: 4, topic: 'Web concepts', question: 'What is web hosting?',
      options: ['Designing a logo', 'Storing website files on a server so others can access them online', 'Buying a computer', 'Writing HTML code'], answer: 1,
      explanation: 'Hosting stores your site\u2019s files on a web server; a domain name points visitors to it.' },

    // ---- Chapter 5 ----
    { id: 'c5q1', chapter: 5, topic: 'C basics', question: 'In C, which header file is needed for printf() and scanf()?',
      options: ['math.h', 'string.h', 'stdio.h', 'conio.h'], answer: 2,
      explanation: 'stdio.h declares the standard input/output functions printf() and scanf().' },
    { id: 'c5q2', chapter: 5, topic: 'Format specifiers', question: 'Which format specifier is used to print an integer in C?',
      options: ['%f', '%c', '%s', '%d'], answer: 3,
      explanation: '%d prints integers, %f floats, %c a character and %s a string.' },
    { id: 'c5q3', chapter: 5, topic: 'Loops', question: 'Which loop in C executes its body at least once, even if the condition is false?',
      options: ['for loop', 'while loop', 'do-while loop', 'Nested loop'], answer: 2,
      explanation: 'do-while checks the condition after running the body, so it always runs at least once.' },
    { id: 'c5q4', chapter: 5, topic: 'Arrays', question: 'In C, the first element of an array has index:',
      options: ['1', '0', '-1', 'Depends on the compiler'], answer: 1,
      explanation: 'C arrays are zero-indexed: an array of 5 elements has indexes 0 to 4.' },
    { id: 'c5q5', chapter: 5, topic: 'Operators', question: 'In C, the expression 17 % 5 evaluates to:',
      options: ['3', '2', '3.4', '0'], answer: 1,
      explanation: '% is the modulus (remainder) operator: 17 = 5×3 + 2, so the remainder is 2.' },
    { id: 'c5q6', chapter: 5, topic: 'Variables', question: 'Which is a valid variable name in C?',
      options: ['2marks', 'total marks', 'total_marks', 'float'], answer: 2,
      explanation: 'Variable names cannot start with a digit, contain spaces, or be a keyword like float.' },

    // ---- Chapter 6 ----
    { id: 'c6q1', chapter: 6, topic: 'Keys', question: 'A primary key in a database table:',
      options: ['Can repeat in many rows', 'Uniquely identifies each record', 'Is always a number', 'Stores passwords'], answer: 1,
      explanation: 'A primary key value is unique and never null, so it identifies exactly one record.' },
    { id: 'c6q2', chapter: 6, topic: 'SQL', question: 'Which SQL command retrieves data from a table?',
      options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'], answer: 2,
      explanation: 'SELECT reads data; INSERT adds, UPDATE changes and DELETE removes records.' },
    { id: 'c6q3', chapter: 6, topic: 'Table structure', question: 'In a database table, a row represents a ____ and a column represents a ____.',
      options: ['Field, record', 'Record, field', 'Table, query', 'Key, index'], answer: 1,
      explanation: 'Each row is one record (e.g. one student); each column is a field/attribute (e.g. name).' },
    { id: 'c6q4', chapter: 6, topic: 'Foreign key', question: 'A foreign key is used to:',
      options: ['Encrypt the database', 'Link one table to the primary key of another table', 'Sort records', 'Delete duplicate rows'], answer: 1,
      explanation: 'A foreign key references another table\u2019s primary key, creating a relationship between tables.' },
    { id: 'c6q5', chapter: 6, topic: 'SQL filtering', question: 'Which SQL clause filters records based on a condition?',
      options: ['ORDER BY', 'WHERE', 'GROUP BY', 'FROM'], answer: 1,
      explanation: 'WHERE selects only rows matching a condition, e.g. WHERE marks >= 80.' },
    { id: 'c6q6', chapter: 6, topic: 'Indexing', question: 'Indexing a database mainly helps to:',
      options: ['Increase file size', 'Search and retrieve records faster', 'Change data types', 'Hide the table'], answer: 1,
      explanation: 'An index works like a book\u2019s index — the DBMS finds matching records without scanning every row.' }
  ];

  /* ---------- state ---------- */
  function loadProgress() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? L.normalizeProgress(JSON.parse(raw)) : L.emptyProgress();
    } catch (e) {
      return L.emptyProgress();
    }
  }
  var progress = loadProgress();
  function saveProgress() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) { /* storage unavailable */ }
  }

  function $(id) { return document.getElementById(id); }
  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function chapterTitle(id) {
    var ch = CHAPTERS.filter(function (c) { return c.id === Number(id); })[0];
    return ch ? ch.title : 'Chapter ' + id;
  }

  /* ---------- tabs ---------- */
  function showTab(name) {
    document.querySelectorAll('.tab').forEach(function (tab) {
      var active = tab.getAttribute('data-tab') === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.panel').forEach(function (panel) {
      panel.classList.toggle('is-active', panel.id === 'panel-' + name);
    });
    if (name === 'dashboard') renderDashboard();
    window.scrollTo({ top: 0 });
  }
  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () { showTab(tab.getAttribute('data-tab')); });
  });
  document.querySelectorAll('[data-goto]').forEach(function (btn) {
    btn.addEventListener('click', function () { showTab(btn.getAttribute('data-goto')); });
  });

  /* ---------- dashboard ---------- */
  function renderDashboard() {
    var overall = L.overallStats(QUESTIONS, progress);
    $('overall-stats').innerHTML =
      stat(overall.mastered + '/' + overall.total, 'Questions mastered') +
      stat(overall.masteryPercent + '%', 'Overall mastery') +
      stat(overall.accuracyPercent + '%', 'Answer accuracy') +
      stat(progress.bookmarks.length, 'Bookmarked');
    function stat(value, label) {
      return '<div class="stat"><b>' + esc(value) + '</b><span>' + esc(label) + '</span></div>';
    }

    var stats = L.chapterStats(QUESTIONS, progress);
    $('chapter-cards').innerHTML = CHAPTERS.map(function (ch) {
      var s = stats.filter(function (r) { return r.chapter === ch.id; })[0] ||
        { total: 0, attempted: 0, mastered: 0, masteryPercent: 0, accuracyPercent: 0 };
      return '<article class="card chapter-card">' +
        '<span class="chapter-tag">Chapter ' + ch.id + '</span>' +
        '<h3>' + esc(ch.title) + '</h3>' +
        '<ul class="topic-list">' + ch.topics.map(function (t) {
          return '<li>' + esc(t) + '</li>';
        }).join('') + '</ul>' +
        '<div class="bar" role="progressbar" aria-valuenow="' + s.masteryPercent +
          '" aria-valuemin="0" aria-valuemax="100" aria-label="Chapter ' + ch.id + ' mastery">' +
          '<i style="width:' + s.masteryPercent + '%"></i></div>' +
        '<div class="bar-meta"><span>' + s.mastered + '/' + s.total + ' mastered · ' +
          s.attempted + ' attempted</span><span>' + s.masteryPercent + '%</span></div>' +
        '<div class="chapter-actions">' +
          '<button class="btn btn-primary" data-practice-chapter="' + ch.id + '">Practice</button>' +
          '<button class="btn" data-note-chapter="' + ch.id + '">Notes</button>' +
        '</div></article>';
    }).join('');
    document.querySelectorAll('[data-practice-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        $('practice-chapter').value = btn.getAttribute('data-practice-chapter');
        renderPractice();
        showTab('practice');
      });
    });
    document.querySelectorAll('[data-note-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () { showTab('notes'); });
    });

    var history = progress.examHistory.slice(-8).reverse();
    $('exam-history').innerHTML = history.length
      ? '<table class="history-table"><thead><tr><th>Date</th><th>Score</th><th>Percent</th><th>Grade</th></tr></thead><tbody>' +
        history.map(function (h) {
          return '<tr><td>' + esc(h.date || '—') + '</td><td>' + h.correct + '/' + h.total +
            '</td><td>' + h.percent + '%</td><td>' + L.gradeForPercent(h.percent).grade + '</td></tr>';
        }).join('') + '</tbody></table>'
      : '<p class="muted">No exams yet. Take a timed exam and your results will appear here.</p>';
  }

  /* ---------- practice ---------- */
  var practiceAnswers = {}; // questionId -> chosen index (this session view)

  function fillChapterSelect(select, allLabel) {
    select.innerHTML = '<option value="all">' + allLabel + '</option>' + CHAPTERS.map(function (ch) {
      return '<option value="' + ch.id + '">Chapter ' + ch.id + ' — ' + esc(ch.title) + '</option>';
    }).join('');
  }
  fillChapterSelect($('practice-chapter'), 'All chapters');
  fillChapterSelect($('exam-chapter'), 'All chapters (mixed paper)');

  function bookmarkButton(q) {
    var on = progress.bookmarks.indexOf(q.id) !== -1;
    return '<button class="bookmark-btn' + (on ? ' is-on' : '') + '" data-bookmark="' + q.id +
      '" aria-pressed="' + on + '">' + (on ? '★ Bookmarked' : '☆ Bookmark') + '</button>';
  }

  function renderPractice() {
    var list = L.filterQuestions(QUESTIONS, {
      chapter: $('practice-chapter').value,
      search: $('practice-search').value,
      bookmarkedOnly: $('practice-bookmarked').checked,
      bookmarks: progress.bookmarks
    });
    $('practice-count').textContent = list.length + ' question' + (list.length === 1 ? '' : 's');
    $('practice-list').innerHTML = list.length ? list.map(function (q, i) {
      var chosen = practiceAnswers[q.id];
      var answered = chosen !== undefined;
      var options = q.options.map(function (opt, idx) {
        var cls = 'option';
        if (answered && idx === q.answer) cls += ' is-correct';
        if (answered && idx === chosen && idx !== q.answer) cls += ' is-wrong';
        return '<button class="' + cls + '" data-answer="' + q.id + ':' + idx + '"' +
          (answered ? ' disabled' : '') + '><span class="letter">' + LETTERS[idx] +
          '</span><span>' + esc(opt) + '</span></button>';
      }).join('');
      var feedback = '';
      if (answered) {
        var right = chosen === q.answer;
        feedback = '<div class="explanation ' + (right ? 'good' : 'bad') + '"><strong>' +
          (right ? 'Correct! ' : 'Not quite — correct answer: ' + LETTERS[q.answer] + '. ') +
          '</strong>' + esc(q.explanation) +
          ' <button class="bookmark-btn" data-retry="' + q.id + '">Try again</button></div>';
      }
      return '<article class="question-card"><div class="question-head"><div>' +
        '<div class="question-meta">Q' + (i + 1) + ' · Chapter ' + q.chapter + ' · ' + esc(q.topic) + '</div>' +
        '<p class="question-text">' + esc(q.question) + '</p></div>' + bookmarkButton(q) +
        '</div><div class="options">' + options + '</div>' + feedback + '</article>';
    }).join('') : '<div class="card empty">No questions match. Try another chapter or clear the search.</div>';

    document.querySelectorAll('[data-answer]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-answer').split(':');
        var q = QUESTIONS.filter(function (x) { return x.id === parts[0]; })[0];
        var idx = Number(parts[1]);
        practiceAnswers[q.id] = idx;
        progress = L.recordAttempt(progress, q.id, idx === q.answer);
        saveProgress();
        renderPractice();
      });
    });
    document.querySelectorAll('[data-retry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        delete practiceAnswers[btn.getAttribute('data-retry')];
        renderPractice();
      });
    });
    bindBookmarks($('practice-list'), renderPractice);
  }

  function bindBookmarks(container, rerender) {
    container.querySelectorAll('[data-bookmark]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        progress.bookmarks = L.toggleBookmark(progress.bookmarks, btn.getAttribute('data-bookmark'));
        saveProgress();
        rerender();
      });
    });
  }

  ['practice-chapter', 'practice-bookmarked'].forEach(function (id) {
    $(id).addEventListener('change', renderPractice);
  });
  $('practice-search').addEventListener('input', renderPractice);

  /* ---------- exam ---------- */
  var exam = null; // { questions, answers, secondsLeft, timerId }

  function updateExamSetupNote() {
    var chapter = $('exam-chapter').value;
    var pool = L.filterQuestions(QUESTIONS, { chapter: chapter }).length;
    var wanted = Number($('exam-count').value);
    $('exam-setup-note').textContent = pool < wanted
      ? 'This selection has only ' + pool + ' questions, so the exam will use all ' + pool + ' (' + pool + ' minutes).'
      : 'Ready: ' + wanted + ' questions in ' + wanted + ' minutes.';
  }
  $('exam-chapter').addEventListener('change', updateExamSetupNote);
  $('exam-count').addEventListener('change', updateExamSetupNote);

  $('exam-start').addEventListener('click', function () {
    var questions = L.selectQuestions(QUESTIONS, {
      chapter: $('exam-chapter').value,
      limit: Number($('exam-count').value)
    });
    if (!questions.length) return;
    exam = { questions: questions, answers: {}, secondsLeft: questions.length * 60, timerId: null };
    $('exam-setup').classList.add('hidden');
    $('exam-result').classList.add('hidden');
    $('exam-running').classList.remove('hidden');
    renderExam();
    tickTimer();
    exam.timerId = window.setInterval(function () {
      exam.secondsLeft -= 1;
      tickTimer();
      if (exam.secondsLeft <= 0) finishExam(true);
    }, 1000);
  });

  function tickTimer() {
    var el = $('exam-timer');
    el.textContent = L.formatTime(exam.secondsLeft);
    el.classList.toggle('is-low', exam.secondsLeft <= 60);
    var answered = Object.keys(exam.answers).length;
    $('exam-progress-text').textContent =
      answered + ' of ' + exam.questions.length + ' answered';
  }

  function renderExam() {
    $('exam-list').innerHTML = exam.questions.map(function (q, i) {
      var options = q.options.map(function (opt, idx) {
        var chosen = exam.answers[q.id] === idx;
        return '<button class="option' + (chosen ? ' is-chosen' : '') +
          '" data-exam-answer="' + q.id + ':' + idx + '"><span class="letter">' +
          LETTERS[idx] + '</span><span>' + esc(opt) + '</span></button>';
      }).join('');
      return '<article class="question-card"><div class="question-meta">Question ' + (i + 1) +
        ' of ' + exam.questions.length + ' · Chapter ' + q.chapter + '</div>' +
        '<p class="question-text">' + esc(q.question) + '</p>' +
        '<div class="options">' + options + '</div></article>';
    }).join('');
    document.querySelectorAll('[data-exam-answer]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-exam-answer').split(':');
        exam.answers[parts[0]] = Number(parts[1]);
        renderExam();
        tickTimer();
      });
    });
  }

  $('exam-submit').addEventListener('click', function () { finishExam(false); });

  function finishExam(timedOut) {
    if (!exam) return;
    window.clearInterval(exam.timerId);
    var result = L.scoreExam(exam.questions, exam.answers);
    // Exam answers also count toward chapter mastery.
    result.details.forEach(function (d) {
      if (!d.isSkipped) progress = L.recordAttempt(progress, d.id, d.isCorrect);
    });
    progress.examHistory.push({
      date: new Date().toISOString().slice(0, 10),
      total: result.total, correct: result.correct, percent: result.percent
    });
    progress = L.normalizeProgress(progress);
    saveProgress();

    var reviewIds = result.wrongIds.concat(result.skippedIds);
    var review = reviewIds.length
      ? '<h2 class="section-title">Review — wrong &amp; skipped (' + reviewIds.length + ')</h2>' +
        '<div class="question-list">' + reviewIds.map(function (id) {
          var q = QUESTIONS.filter(function (x) { return x.id === id; })[0];
          var chosen = exam.answers[id];
          return '<article class="question-card"><div class="question-head"><div>' +
            '<div class="question-meta">Chapter ' + q.chapter + ' · ' + esc(q.topic) + '</div>' +
            '<p class="question-text">' + esc(q.question) + '</p></div>' + bookmarkButton(q) + '</div>' +
            '<div class="options">' + q.options.map(function (opt, idx) {
              var cls = 'option';
              if (idx === q.answer) cls += ' is-correct';
              if (idx === chosen && idx !== q.answer) cls += ' is-wrong';
              return '<button class="' + cls + '" disabled><span class="letter">' + LETTERS[idx] +
                '</span><span>' + esc(opt) + '</span></button>';
            }).join('') + '</div>' +
            '<div class="explanation"><strong>' +
            (chosen === undefined ? 'Skipped. ' : 'Your answer: ' + LETTERS[chosen] + '. ') +
            'Correct answer: ' + LETTERS[q.answer] + '. </strong>' + esc(q.explanation) +
            '</div></article>';
        }).join('') + '</div>'
      : '<div class="card empty">Perfect paper — nothing to review. 🎉</div>';

    $('exam-running').classList.add('hidden');
    var box = $('exam-result');
    box.classList.remove('hidden');
    box.innerHTML =
      '<div class="card result-hero"><p class="muted">' +
      (timedOut ? 'Time is up — exam submitted automatically.' : 'Exam submitted.') + '</p>' +
      '<p class="score">' + result.correct + ' / ' + result.total + '</p>' +
      '<p><strong>' + result.percent + '% · Grade ' + result.grade.grade + '</strong> — ' +
      esc(result.grade.label) + '</p>' +
      '<div class="result-grid">' +
      '<div class="stat"><b>' + result.correct + '</b><span>Correct</span></div>' +
      '<div class="stat"><b>' + result.wrong + '</b><span>Wrong</span></div>' +
      '<div class="stat"><b>' + result.skipped + '</b><span>Skipped</span></div>' +
      '<div class="stat"><b>' + result.grade.point.toFixed(1) + '</b><span>Grade point</span></div>' +
      '</div><div class="row" style="justify-content:center;margin-top:1rem">' +
      '<button class="btn btn-primary" id="exam-again">New exam</button>' +
      '<button class="btn" id="exam-to-dashboard">View dashboard</button></div></div>' + review;
    exam = null;
    $('exam-again').addEventListener('click', function () {
      box.classList.add('hidden');
      $('exam-setup').classList.remove('hidden');
      updateExamSetupNote();
    });
    $('exam-to-dashboard').addEventListener('click', function () { showTab('dashboard'); });
    bindBookmarks(box, function () { /* keep result view; just refresh buttons */ 
      box.querySelectorAll('[data-bookmark]').forEach(function (btn) {
        var on = progress.bookmarks.indexOf(btn.getAttribute('data-bookmark')) !== -1;
        btn.classList.toggle('is-on', on);
        btn.textContent = on ? '★ Bookmarked' : '☆ Bookmark';
      });
    });
    window.scrollTo({ top: 0 });
  }

  /* ---------- notes ---------- */
  function renderNotes() {
    $('notes-list').innerHTML = CHAPTERS.map(function (ch) {
      return '<article class="card note-card"><span class="chapter-tag">Chapter ' + ch.id + '</span>' +
        '<h3>' + esc(ch.title) + '</h3>' +
        '<textarea data-note="' + ch.id + '" placeholder="Key points, formulas, mistakes to avoid…" ' +
        'aria-label="Notes for chapter ' + ch.id + '">' + esc(progress.notes[ch.id] || '') + '</textarea>' +
        '<div class="bar-meta"><span data-note-status="' + ch.id + '">Saved on this device</span></div></article>';
    }).join('');
    document.querySelectorAll('[data-note]').forEach(function (area) {
      area.addEventListener('input', function () {
        progress.notes[area.getAttribute('data-note')] = area.value;
        saveProgress();
        var status = document.querySelector('[data-note-status="' + area.getAttribute('data-note') + '"]');
        if (status) status.textContent = 'Saved ✓ ' + new Date().toLocaleTimeString();
      });
    });
  }

  /* ---------- export / import / reset ---------- */
  function dataMessage(text) { $('data-message').textContent = text; }

  $('export-btn').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'hsc-ict-progress.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    dataMessage('Progress exported as hsc-ict-progress.json.');
  });

  $('import-file').addEventListener('change', function (event) {
    var file = event.target.files[0];
    if (!file) return;
    file.text().then(function (text) {
      var parsed;
      try { parsed = JSON.parse(text); } catch (e) {
        dataMessage('Import failed: that file is not valid JSON.');
        return;
      }
      var check = L.validateProgress(parsed);
      if (!check.ok) {
        dataMessage('Import failed: ' + check.error);
        return;
      }
      progress = L.mergeProgress(progress, check.progress);
      saveProgress();
      renderAll();
      dataMessage('Import successful — progress merged. Bookmarks: ' + progress.bookmarks.length +
        ', questions attempted: ' + Object.keys(progress.attempted).length + '.');
    }).catch(function () {
      dataMessage('Import failed: could not read that file.');
    });
    event.target.value = '';
  });

  $('reset-btn').addEventListener('click', function () {
    if (!window.confirm('Reset ALL progress, bookmarks, notes and exam history? This cannot be undone.')) return;
    progress = L.emptyProgress();
    practiceAnswers = {};
    saveProgress();
    renderAll();
    dataMessage('All progress has been reset.');
  });

  /* ---------- init ---------- */
  function renderAll() {
    renderDashboard();
    renderPractice();
    renderNotes();
    updateExamSetupNote();
  }
  renderAll();
})();
