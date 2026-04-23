/* ============================================================
   QUIZ.JS — Language toggle + full quiz engine
   3 screens: Intro → Questions → Results
   ============================================================ */
(function () {
  'use strict';

  /* ── Language Toggle ─────────────────────────────────────── */
  var LANG_KEY = 'app-lang';
  var currentLang = localStorage.getItem(LANG_KEY) || 'en';

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang === 'id' ? 'id' : 'en';

    var els = document.querySelectorAll('[data-en]');
    els.forEach(function (el) {
      var text = el.getAttribute('data-' + lang);
      if (text !== null) el.innerHTML = text;
    });

    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.setAttribute('data-lang', lang);
      toggle.setAttribute('aria-checked', lang === 'id' ? 'true' : 'false');
      var lblEn = toggle.querySelector('.lang-en');
      var lblId = toggle.querySelector('.lang-id');
      if (lblEn) lblEn.classList.toggle('active', lang === 'en');
      if (lblId) lblId.classList.toggle('active', lang === 'id');
    }

    // Re-render current question if on question screen
    if (quizState.screen === 'question') {
      renderQuestion();
    }
  }

  function initLangToggle() {
    var toggle = document.getElementById('lang-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function () {
      applyLang(currentLang === 'en' ? 'id' : 'en');
    });
    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        applyLang(currentLang === 'en' ? 'id' : 'en');
      }
    });
    applyLang(currentLang);
  }

  /* ── Mobile Nav ──────────────────────────────────────────── */
  function initMobileNav() {
    var hamburger = document.getElementById('hamburger');
    var mobileNav = document.getElementById('mobile-nav');
    if (!hamburger || !mobileNav) return;
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Quiz Data ───────────────────────────────────────────── */
  var CHAPTERS = [
    { key: 'ch1', nameEn: 'Akar', nameId: 'Akar', color: '#4CAF82', bg: '#EAF7EF' },
    { key: 'ch2', nameEn: 'Learning & Calling', nameId: 'Belajar & Panggilan', color: '#0468B1', bg: '#EBF4FC' },
    { key: 'ch3', nameEn: 'International Steps', nameId: 'Langkah Internasional', color: '#00689D', bg: '#E5F4FA' },
    { key: 'ch4', nameEn: 'First Mission', nameId: 'Misi Pertama', color: '#E5A823', bg: '#FDF6E3' },
    { key: 'ch5', nameEn: 'Emergency Mission', nameId: 'Misi Darurat', color: '#EE4B4B', bg: '#FDEAEA' },
    { key: 'ch6', nameEn: 'Return to Roots', nameId: 'Kembali ke Akar', color: '#7C5CBF', bg: '#F0ECFB' }
  ];

  var QUESTIONS = [
    {
      chapter: 0,
      en: { q: 'When I reflect on my earliest memories and community, I feel most connected to...', opts: ['The land and nature that shaped me', 'The stories elders passed down', 'The struggles my community faced together', 'The values instilled in my family'] },
      id: { q: 'Ketika saya merenungkan kenangan awal dan komunitas saya, saya merasa paling terhubung dengan...', opts: ['Tanah dan alam yang membentuk saya', 'Cerita yang diturunkan para tetua', 'Perjuangan yang dihadapi bersama komunitas', 'Nilai-nilai yang ditanamkan dalam keluarga'] }
    },
    {
      chapter: 0,
      en: { q: 'My sense of identity is primarily rooted in...', opts: ['Where I come from geographically', 'The profession I chose', 'The people I serve', 'The experiences I have collected'] },
      id: { q: 'Rasa identitas saya terutama berakar pada...', opts: ['Asal tempat tinggal saya', 'Profesi yang saya pilih', 'Orang-orang yang saya layani', 'Pengalaman yang saya kumpulkan'] }
    },
    {
      chapter: 1,
      en: { q: 'My path into mental health work felt most like...', opts: ['A natural evolution from personal experience', 'An academic discovery that excited me', 'A calling I heard from seeing others suffer', 'A practical career choice'] },
      id: { q: 'Perjalanan saya ke dunia kesehatan mental terasa seperti...', opts: ['Evolusi alami dari pengalaman pribadi', 'Penemuan akademis yang membangkitkan minat', 'Panggilan yang saya dengar dari melihat penderitaan orang lain', 'Pilihan karir yang praktis'] }
    },
    {
      chapter: 1,
      en: { q: 'During my early professional training, what motivated me most was...', opts: ['Mastering clinical techniques', 'Understanding the human condition deeply', 'Building connections with communities', 'Advocating for systemic change'] },
      id: { q: 'Selama pelatihan profesional awal saya, yang paling memotivasi saya adalah...', opts: ['Menguasai teknik klinis', 'Memahami kondisi manusia secara mendalam', 'Membangun koneksi dengan komunitas', 'Mengadvokasi perubahan sistemik'] }
    },
    {
      chapter: 2,
      en: { q: 'When I first stepped into international work, the greatest challenge was...', opts: ['Language and cultural barriers', 'Navigating institutional bureaucracy', 'Adapting evidence-based methods to new contexts', 'Establishing trust with new communities'] },
      id: { q: 'Saat pertama kali terlibat dalam kerja internasional, tantangan terbesar adalah...', opts: ['Hambatan bahasa dan budaya', 'Menavigasi birokrasi institusional', 'Mengadaptasi metode berbasis bukti ke konteks baru', 'Membangun kepercayaan dengan komunitas baru'] }
    },
    {
      chapter: 2,
      en: { q: 'Cross-cultural competency in mental health means...', opts: ['Translating Western models accurately', 'Learning local healing traditions first', 'Co-creating approaches with local communities', 'Following international MHPSS guidelines strictly'] },
      id: { q: 'Kompetensi lintas budaya dalam kesehatan mental berarti...', opts: ['Menerjemahkan model Barat secara akurat', 'Mempelajari tradisi penyembuhan lokal terlebih dahulu', 'Menciptakan pendekatan bersama komunitas lokal', 'Mengikuti pedoman MHPSS internasional secara ketat'] }
    },
    {
      chapter: 3,
      en: { q: 'On international missions, the most impactful work I have done involves...', opts: ['Direct clinical support to individuals', 'Training and capacity building for local staff', 'Policy development and advocacy', 'Community-based psychosocial programming'] },
      id: { q: 'Dalam misi internasional, pekerjaan paling berdampak yang pernah saya lakukan melibatkan...', opts: ['Dukungan klinis langsung kepada individu', 'Pelatihan dan pengembangan kapasitas staf lokal', 'Pengembangan kebijakan dan advokasi', 'Program psikososial berbasis komunitas'] }
    },
    {
      chapter: 3,
      en: { q: 'Sustaining mental health programs in resource-limited settings requires...', opts: ['More international funding', 'Training local communities as first responders', 'Standardized global protocols', 'Technology-based solutions'] },
      id: { q: 'Mempertahankan program kesehatan mental di lingkungan terbatas sumber daya membutuhkan...', opts: ['Lebih banyak pendanaan internasional', 'Melatih komunitas lokal sebagai responden pertama', 'Protokol global yang terstandarisasi', 'Solusi berbasis teknologi'] }
    },
    {
      chapter: 4,
      en: { q: 'When responding to acute emergencies, the first priority for mental health is...', opts: ['Psychological first aid for survivors', 'Ensuring basic safety and needs are met first', 'Deploying clinical specialists immediately', 'Establishing mental health units in medical facilities'] },
      id: { q: 'Saat merespons kedaruratan akut, prioritas pertama untuk kesehatan mental adalah...', opts: ['Pertolongan pertama psikologis bagi para penyintas', 'Memastikan keamanan dan kebutuhan dasar terpenuhi terlebih dahulu', 'Segera mendeploy spesialis klinis', 'Membangun unit kesehatan mental di fasilitas medis'] }
    },
    {
      chapter: 4,
      en: { q: 'Working across three continents has taught me that trauma...', opts: ['Is expressed universally through the same symptoms', 'Is always shaped by cultural and social context', 'Is primarily a biological response', 'Requires specialized Western therapeutic approaches'] },
      id: { q: 'Bekerja di tiga benua telah mengajarkan saya bahwa trauma...', opts: ['Diekspresikan secara universal melalui gejala yang sama', 'Selalu dibentuk oleh konteks budaya dan sosial', 'Terutama merupakan respons biologis', 'Membutuhkan pendekatan terapeutik Barat yang terspesialisasi'] }
    },
    {
      chapter: 5,
      en: { q: 'Returning to my roots after years of international work feels like...', opts: ['Coming home to apply everything I have learned', 'A step back in terms of global impact', 'The most meaningful chapter yet', 'An opportunity to advocate for local systems change'] },
      id: { q: 'Kembali ke akar setelah bertahun-tahun kerja internasional terasa seperti...', opts: ['Pulang ke rumah untuk menerapkan semua yang telah saya pelajari', 'Selangkah mundur dalam hal dampak global', 'Bab paling bermakna hingga saat ini', 'Kesempatan untuk mengadvokasi perubahan sistem lokal'] }
    },
    {
      chapter: 5,
      en: { q: 'The legacy I want to leave in my community is...', opts: ['A strong network of trained local practitioners', 'Policy change that protects mental health rights', 'A culture of openness about mental health', 'Integrated MHPSS into all humanitarian response systems'] },
      id: { q: 'Warisan yang ingin saya tinggalkan di komunitas saya adalah...', opts: ['Jaringan praktisi lokal terlatih yang kuat', 'Perubahan kebijakan yang melindungi hak kesehatan mental', 'Budaya keterbukaan tentang kesehatan mental', 'MHPSS terintegrasi dalam semua sistem respons kemanusiaan'] }
    }
  ];

  /* Scoring: each question maps to a chapter (0-indexed) */
  var quizState = {
    screen: 'intro',
    currentQ: 0,
    answers: [], // index of selected option per question
    scores: [0, 0, 0, 0, 0, 0] // score per chapter
  };

  /* ── Screen Management ───────────────────────────────────── */
  function showScreen(name) {
    quizState.screen = name;
    var screens = document.querySelectorAll('.quiz-screen');
    screens.forEach(function (s) { s.classList.remove('active'); });
    var target = document.getElementById('screen-' + name);
    if (target) {
      target.classList.add('active');
      target.setAttribute('aria-live', 'polite');
    }
  }

  /* ── Render Question ─────────────────────────────────────── */
  function renderQuestion() {
    var q = QUESTIONS[quizState.currentQ];
    if (!q) return;

    var lang = currentLang;
    var data = lang === 'id' ? q.id : q.en;
    var chap = CHAPTERS[q.chapter];

    var total = QUESTIONS.length;
    var current = quizState.currentQ + 1;

    // Progress bar
    var pct = Math.round((current / total) * 100);
    var fill = document.getElementById('quiz-progress-fill');
    var label = document.getElementById('quiz-progress-label');
    var pbar = document.getElementById('quiz-progressbar');
    if (fill)  fill.style.width = pct + '%';
    if (label) label.textContent = current + ' / ' + total;
    if (pbar)  pbar.setAttribute('aria-valuenow', pct);

    // Category badge
    var badge = document.getElementById('quiz-cat-badge');
    if (badge) {
      badge.textContent = lang === 'id' ? chap.nameId : chap.nameEn;
      badge.style.background = chap.bg;
      badge.style.color = chap.color;
    }

    // Question card top border
    var qcard = document.getElementById('quiz-question-card');
    if (qcard) qcard.style.borderTopColor = chap.color;

    // Question text
    var qtext = document.getElementById('quiz-question-text');
    if (qtext) qtext.textContent = data.q;

    // Options
    var optsContainer = document.getElementById('quiz-options');
    if (!optsContainer) return;
    optsContainer.innerHTML = '';

    data.opts.forEach(function (opt, i) {
      var selected = quizState.answers[quizState.currentQ] === i;
      var div = document.createElement('label');
      div.className = 'quiz-option' + (selected ? ' selected' : '');
      div.innerHTML =
        '<div class="option-radio"><div class="option-radio-dot"></div></div>' +
        '<span class="option-text">' + opt + '</span>';
      div.addEventListener('click', function () {
        quizState.answers[quizState.currentQ] = i;
        renderQuestion(); // re-render to show selection
      });
      optsContainer.appendChild(div);
    });

    // Back button
    var btnBack = document.getElementById('quiz-btn-back');
    if (btnBack) {
      if (quizState.currentQ === 0) {
        btnBack.style.visibility = 'hidden';
      } else {
        btnBack.style.visibility = 'visible';
      }
    }

    // Next/Results button
    var btnNext = document.getElementById('quiz-btn-next');
    if (btnNext) {
      var isLast = quizState.currentQ === QUESTIONS.length - 1;
      btnNext.textContent = isLast
        ? (lang === 'id' ? 'Lihat Hasil →' : 'See Results →')
        : (lang === 'id' ? 'Selanjutnya →' : 'Next →');
    }
  }

  /* ── Calculate Results ───────────────────────────────────── */
  function calcResults() {
    var scores = [0, 0, 0, 0, 0, 0];
    var counts = [0, 0, 0, 0, 0, 0];

    QUESTIONS.forEach(function (q, i) {
      counts[q.chapter]++;
      var ans = quizState.answers[i];
      if (typeof ans === 'number') {
        // Score: option 0 = 3 pts, 1 = 2 pts, 2 = 2 pts, 3 = 1 pt (simplified scoring)
        var pts = [3, 2, 2, 1];
        scores[q.chapter] += pts[ans] || 0;
      }
    });

    // Normalize to percentage
    var pcts = scores.map(function (s, i) {
      var max = counts[i] * 3;
      return max > 0 ? Math.round((s / max) * 100) : 0;
    });

    var overall = Math.round(pcts.reduce(function (a, b) { return a + b; }, 0) / 6);
    return { pcts: pcts, overall: overall };
  }

  /* ── Render Results ──────────────────────────────────────── */
  function renderResults() {
    var r = calcResults();
    var lang = currentLang;

    // Ring
    var CIRC = 327; // 2 * pi * 52
    var ring = document.querySelector('.ring-fill');
    var ringNum = document.querySelector('.ring-score-num');
    if (ring) {
      // Color by score
      var strokeColor = r.overall >= 80 ? '#4CAF82'
                      : r.overall >= 60 ? '#E5A823'
                      : r.overall >= 40 ? '#F0B429'
                      :                   '#EE4B4B';
      ring.setAttribute('stroke', strokeColor);

      setTimeout(function () {
        var offset = CIRC * (1 - r.overall / 100);
        ring.style.strokeDashoffset = offset;
      }, 200);
    }
    if (ringNum) ringNum.textContent = r.overall + '%';

    // Tier
    var tierTitle = document.getElementById('results-tier-title');
    var tierSub   = document.getElementById('results-tier-sub');
    if (tierTitle && tierSub) {
      var tiers = {
        en: [
          { min: 75, title: 'Humanitarian Leader', sub: 'Your journey reflects deep commitment and broad impact across all dimensions.' },
          { min: 55, title: 'Experienced Practitioner', sub: 'You have built substantial expertise and cross-cultural competence.' },
          { min: 35, title: 'Emerging Professional', sub: 'You are on a meaningful path with growing insight and dedication.' },
          { min: 0,  title: 'Beginning the Journey', sub: 'Every great journey starts with curiosity and a willingness to learn.' }
        ],
        id: [
          { min: 75, title: 'Pemimpin Kemanusiaan', sub: 'Perjalanan Anda mencerminkan komitmen mendalam dan dampak luas di semua dimensi.' },
          { min: 55, title: 'Praktisi Berpengalaman', sub: 'Anda telah membangun keahlian substansial dan kompetensi lintas budaya.' },
          { min: 35, title: 'Profesional yang Berkembang', sub: 'Anda sedang menempuh jalur bermakna dengan wawasan dan dedikasi yang tumbuh.' },
          { min: 0,  title: 'Memulai Perjalanan', sub: 'Setiap perjalanan hebat dimulai dengan rasa ingin tahu dan kemauan untuk belajar.' }
        ]
      };
      var list = tiers[lang] || tiers.en;
      var tier = list.find(function (t) { return r.overall >= t.min; }) || list[list.length - 1];
      tierTitle.textContent = tier.title;
      tierSub.textContent   = tier.sub;
    }

    // Category bars
    var barsContainer = document.getElementById('category-bars');
    if (barsContainer) {
      barsContainer.innerHTML = '';
      CHAPTERS.forEach(function (ch, i) {
        var name = lang === 'id' ? ch.nameId : ch.nameEn;
        var pct  = r.pcts[i];
        var item = document.createElement('div');
        item.className = 'category-bar-item';
        item.innerHTML =
          '<div class="cat-bar-label"><span>' + name + '</span><span>' + pct + '%</span></div>' +
          '<div class="cat-bar-track"><div class="cat-bar-fill" style="background:' + ch.color + '" data-width="' + pct + '"></div></div>';
        barsContainer.appendChild(item);
      });

      // Animate bars with double rAF
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          barsContainer.querySelectorAll('.cat-bar-fill').forEach(function (bar) {
            bar.style.width = bar.getAttribute('data-width') + '%';
          });
        });
      });
    }

    // Recommendation
    var recBox = document.getElementById('recommendation-text');
    if (recBox) {
      var recEn = 'Continue exploring the chapters to deepen your understanding of each phase in this professional journey. Each chapter holds unique insights about resilience, growth, and service to humanity.';
      var recId = 'Teruslah menjelajahi setiap bab untuk memperdalam pemahaman Anda tentang setiap fase dalam perjalanan profesional ini. Setiap bab menyimpan wawasan unik tentang ketangguhan, pertumbuhan, dan pengabdian kepada kemanusiaan.';
      recBox.textContent = lang === 'id' ? recId : recEn;
    }
  }

  /* ── Quiz Event Listeners ────────────────────────────────── */
  function initQuiz() {
    var btnStart = document.getElementById('quiz-btn-start');
    if (btnStart) {
      btnStart.addEventListener('click', function () {
        quizState.currentQ = 0;
        quizState.answers = [];
        showScreen('question');
        renderQuestion();
      });
    }

    var btnBack = document.getElementById('quiz-btn-back');
    if (btnBack) {
      btnBack.addEventListener('click', function () {
        if (quizState.currentQ > 0) {
          quizState.currentQ--;
          renderQuestion();
        }
      });
    }

    var btnNext = document.getElementById('quiz-btn-next');
    if (btnNext) {
      btnNext.addEventListener('click', function () {
        if (quizState.currentQ < QUESTIONS.length - 1) {
          quizState.currentQ++;
          renderQuestion();
        } else {
          showScreen('results');
          renderResults();
        }
      });
    }

    var btnRetake = document.getElementById('quiz-btn-retake');
    if (btnRetake) {
      btnRetake.addEventListener('click', function () {
        quizState.currentQ = 0;
        quizState.answers = [];
        quizState.scores  = [0, 0, 0, 0, 0, 0];
        showScreen('intro');
      });
    }
  }

  /* ── Init ────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initLangToggle();
    initMobileNav();
    initQuiz();
  });

})();
