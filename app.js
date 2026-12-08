/* =========================================================
   BioVokabeln – Lernlogik
   Karteikarten · Multiple Choice · Schreiben
   ========================================================= */

(function () {
  "use strict";

  const { SECTIONS, VOCAB } = window.BIO_DATA;
  const PROGRESS_KEY = "biovokabeln.progress.v1";
  const SETTINGS_KEY = "biovokabeln.settings.v1";

  const byId = new Map(VOCAB.map(function (v) { return [v.id, v]; }));
  const sectionById = new Map(SECTIONS.map(function (s) { return [s.id, s]; }));
  const SECTION_COLORS = {
    allgemein: "#3d8b5f",
    mitochondrium: "#d9784a",
    chloroplast: "#4d9142",
    golgi: "#bd5f8a",
    zellkern: "#a1638a"
  };

  const app = document.getElementById("app");

  const state = {
    screen: "home",
    lastScreen: "",
    settings: loadSettings(),
    progress: loadProgress(),
    session: null,
    glossaryQuery: ""
  };

  /* ---------------------------------------------------------
     Icons
     --------------------------------------------------------- */
  const svg = function (inner, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' +
      (extra ? " " + extra : "") + ">" + inner + "</svg>";
  };

  const ICONS = {
    cards: svg('<rect x="3" y="7" width="13" height="15" rx="3"/><path d="M8 3.5h9.5A3.5 3.5 0 0 1 21 7v12"/>'),
    quiz: svg('<path d="M9 6h12M9 12h12M9 18h12"/><path d="m3 6 1.5 1.5L7 5"/><path d="m3 12 1.5 1.5L7 11"/><path d="m3 18 1.5 1.5L7 17"/>'),
    type: svg('<rect x="2.5" y="6.5" width="19" height="12" rx="3"/><path d="M6.5 10.5h.01M9.5 10.5h.01M12.5 10.5h.01M15.5 10.5h.01M18 10.5h.01M7 14.5h10"/>'),
    eye: svg('<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/>'),
    eyeOff: svg('<path d="m3 3 18 18"/><path d="M10.5 6.2A10.7 10.7 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3 3.6"/><path d="M6.3 7.6A17.7 17.7 0 0 0 2.5 12S6 18 12 18c1.5 0 2.8-.3 4-.9"/>'),
    arrow: svg('<path d="M4 12h16"/><path d="m13 5 7 7-7 7"/>'),
    flame: svg('<path d="M12 22c4.1 0 7-2.7 7-6.5 0-4.8-4.4-7.3-5.2-12-2.3 2.2-3.2 4.4-2.8 7-1.3-.7-2-2-2-3.7C7.7 9 5 11.6 5 15.5 5 19.3 7.9 22 12 22Z"/>'),
    check: svg('<path d="m4.5 12.5 5 5L19.5 6.5"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    refresh: svg('<path d="M20 11a8 8 0 1 0-2.3 6.4"/><path d="M20 4v7h-7"/>'),
    book: svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>'),
    spark: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>'),
    target: svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>')
  };

  /* ---------------------------------------------------------
     Storage
     --------------------------------------------------------- */
  function defaultSettings() {
    return {
      sections: SECTIONS.map(function (s) { return s.id; }),
      mode: "karten",
      direction: "gemischt",
      length: 10,
      imageHint: true
    };
  }

  function loadSettings() {
    try {
      const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
      if (!raw) return defaultSettings();
      const base = defaultSettings();
      const sections = Array.isArray(raw.sections)
        ? raw.sections.filter(function (id) { return sectionById.has(id); })
        : base.sections;
      return {
        sections: sections,
        mode: ["karten", "quiz", "schreiben"].indexOf(raw.mode) !== -1 ? raw.mode : base.mode,
        direction: ["gemischt", "t2d", "d2t"].indexOf(raw.direction) !== -1 ? raw.direction : base.direction,
        length: raw.length === "all" || raw.length === 10 || raw.length === 20 ? raw.length : base.length,
        imageHint: raw.imageHint !== false
      };
    } catch (err) {
      return defaultSettings();
    }
  }

  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings)); } catch (err) {}
  }

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "null");
      if (!raw || !raw.stats || typeof raw.stats !== "object") return { stats: {} };
      const stats = {};
      VOCAB.forEach(function (v) {
        const s = raw.stats[v.id];
        if (!s) return;
        stats[v.id] = {
          seen: Math.max(0, Number(s.seen) || 0),
          correct: Math.max(0, Number(s.correct) || 0),
          wrong: Math.max(0, Number(s.wrong) || 0),
          box: Math.min(5, Math.max(0, Number(s.box) || 0)),
          last: Number(s.last) || null
        };
      });
      return { stats: stats };
    } catch (err) {
      return { stats: {} };
    }
  }

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress)); } catch (err) {}
  }

  /* ---------------------------------------------------------
     Helpers
     --------------------------------------------------------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function poolForSections() {
    return VOCAB.filter(function (v) { return state.settings.sections.indexOf(v.section) !== -1; });
  }

  function allSectionsSelected() {
    return state.settings.sections.length === SECTIONS.length;
  }

  function sectionTerms(sectionId) {
    return VOCAB.filter(function (v) { return v.section === sectionId; });
  }

  function overallStats() {
    let seen = 0, secure = 0, correct = 0, wrong = 0;
    VOCAB.forEach(function (v) {
      const s = state.progress.stats[v.id];
      if (!s) return;
      if (s.seen > 0) seen++;
      if (s.box >= 3) secure++;
      correct += s.correct;
      wrong += s.wrong;
    });
    const attempts = correct + wrong;
    return {
      seen: seen,
      secure: secure,
      attempts: attempts,
      accuracy: attempts ? Math.round((correct / attempts) * 100) : null
    };
  }

  function modeLabel(mode) {
    return mode === "quiz" ? "Multiple Choice" : mode === "schreiben" ? "Schreiben" : "Karteikarte";
  }

  function modeHomeLabel(mode) {
    return mode === "quiz" ? "Multiple Choice" : mode === "schreiben" ? "Schreiben" : "Karteikarten";
  }

  function sessionCountLabel(count) {
    const word = state.settings.mode === "schreiben" ? "Begriffe" : "Karten";
    return count + " " + word;
  }

  /* ---------------------------------------------------------
     Session
     --------------------------------------------------------- */
  function pickDirection(mode, setting) {
    if (mode === "schreiben") return "d2t";
    if (setting === "gemischt") return Math.random() < 0.5 ? "t2d" : "d2t";
    return setting;
  }

  function buildSession(terms, options) {
    options = options || {};
    const mode = options.mode || state.settings.mode;
    const direction = options.direction || state.settings.direction;
    if (!terms.length) return;

    const items = shuffle(terms).map(function (t) {
      return { id: t.id, dir: pickDirection(mode, direction) };
    });

    state.session = {
      items: items,
      index: 0,
      results: [],
      mode: mode,
      direction: direction,
      correct: 0,
      wrong: 0,
      streak: 0,
      bestStreak: 0,
      startedAt: Date.now(),
      revealed: false,
      answered: false,
      selected: null,
      options: [],
      typed: "",
      hintUsed: false,
      resultType: null
    };
    prepareItem();
    state.screen = "study";
    render();
  }

  function startFromSettings() {
    const pool = poolForSections();
    if (!pool.length) return;
    const n = state.settings.length === "all"
      ? pool.length
      : Math.min(state.settings.length, pool.length);
    buildSession(shuffle(pool).slice(0, n), {
      mode: state.settings.mode,
      direction: state.settings.direction
    });
  }

  function prepareItem() {
    const s = state.session;
    if (!s) return;
    const item = s.items[s.index];
    if (!item) return;
    const term = byId.get(item.id);
    s.revealed = false;
    s.answered = false;
    s.selected = null;
    s.typed = "";
    s.hintUsed = false;
    s.resultType = null;
    s.options = s.mode === "quiz" ? makeOptions(term, item.dir) : [];
  }

  function makeOptions(term, direction) {
    const correct = direction === "t2d" ? term.definition : term.term;
    const valueOf = function (v) { return direction === "t2d" ? v.definition : v.term; };
    const sameSection = shuffle(VOCAB.filter(function (v) {
      return v.id !== term.id && v.section === term.section;
    }));
    const otherSections = shuffle(VOCAB.filter(function (v) {
      return v.id !== term.id && v.section !== term.section;
    }));
    const options = [correct];
    sameSection.concat(otherSections).forEach(function (v) {
      if (options.length >= 4) return;
      const value = valueOf(v);
      if (options.indexOf(value) === -1) options.push(value);
    });
    return shuffle(options);
  }

  function updateStat(term, correct) {
    const stats = state.progress.stats;
    const s = stats[term.id] || { seen: 0, correct: 0, wrong: 0, box: 0, last: null };
    s.seen += 1;
    s.last = Date.now();
    if (correct) {
      s.correct += 1;
      s.box = Math.min(5, (s.box || 0) + 1);
    } else {
      s.wrong += 1;
      s.box = 0;
    }
    stats[term.id] = s;
    saveProgress();
  }

  function bumpStreak(correct) {
    const s = state.session;
    if (correct) {
      s.streak += 1;
      s.bestStreak = Math.max(s.bestStreak, s.streak);
    } else {
      s.streak = 0;
    }
  }

  function registerResult(correct, given) {
    const s = state.session;
    const item = s.items[s.index];
    const term = byId.get(item.id);
    s.answered = true;
    s.resultType = s.resultType || (correct ? "correct" : "wrong");
    updateStat(term, correct);
    bumpStreak(correct);
    if (correct) s.correct += 1; else s.wrong += 1;
    s.results.push({
      id: term.id,
      dir: item.dir,
      correct: correct,
      given: given == null ? "" : String(given),
      mode: s.mode
    });
  }

  function nextItem() {
    const s = state.session;
    if (!s) return;
    s.index += 1;
    if (s.index >= s.items.length) {
      state.screen = "results";
      render();
      return;
    }
    prepareItem();
    render({ keepScroll: true });
  }

  function rateCard(value) {
    const s = state.session;
    if (!s || s.mode !== "karten" || !s.revealed || s.answered) return;
    registerResult(value === "good");
    nextItem();
  }

  function chooseOption(index) {
    const s = state.session;
    if (!s || s.mode !== "quiz" || s.answered) return;
    const item = s.items[s.index];
    const term = byId.get(item.id);
    const correctValue = item.dir === "t2d" ? term.definition : term.term;
    const chosen = s.options[index];
    const correct = chosen === correctValue;
    s.selected = index;
    s.resultType = correct ? "correct" : "wrong";
    registerResult(correct, chosen);
    render({ keepScroll: true });
  }

  function checkTyped() {
    const s = state.session;
    if (!s || s.mode !== "schreiben" || s.answered) return;
    const input = document.getElementById("typed-input");
    if (input) s.typed = input.value;
    const term = byId.get(s.items[s.index].id);
    const result = evaluateTyped(s.typed, term);
    s.resultType = result;
    registerResult(result !== "wrong", s.typed);
    render({ keepScroll: true });
  }

  function restartSession() {
    if (!state.session) return;
    const terms = state.session.items.map(function (item) { return byId.get(item.id); });
    buildSession(terms, {
      mode: state.session.mode,
      direction: state.session.direction
    });
  }

  /* ---------------------------------------------------------
     Antwortprüfung (Schreiben)
     --------------------------------------------------------- */
  function normalizeText(value) {
    return String(value)
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\(.*?\)/g, " ")
      .replace(/[^a-z0-9]/g, "");
  }

  function answerCandidates(term) {
    const base = term.term.replace(/\(.*?\)/g, " ").trim();
    return [term.term, base].concat(term.aliases || [])
      .map(normalizeText)
      .filter(Boolean);
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(
          prev[j] + 1,
          cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
      prev = cur;
    }
    return prev[n];
  }

  function evaluateTyped(input, term) {
    const value = normalizeText(input);
    if (!value) return "wrong";
    const candidates = answerCandidates(term);
    if (candidates.indexOf(value) !== -1) return "correct";
    const tolerance = value.length >= 10 ? 2 : value.length >= 5 ? 1 : 0;
    let best = Infinity;
    candidates.forEach(function (c) { best = Math.min(best, levenshtein(value, c)); });
    return tolerance > 0 && best <= tolerance ? "close" : "wrong";
  }

  function hintPattern(term) {
    const base = term.term.replace(/\s*\(.*?\)\s*/g, "").trim();
    return Array.from(base).map(function (ch, i) {
      if (ch === " ") return "\u00A0\u00A0";
      return i === 0 ? ch : "_";
    }).join(" ");
  }

  /* ---------------------------------------------------------
     Views
     --------------------------------------------------------- */
  function render(options) {
    options = options || {};
    const changed = state.lastScreen !== state.screen;
    state.lastScreen = state.screen;

    if (state.screen === "home") {
      app.innerHTML = homeView();
    } else if (state.screen === "study") {
      app.innerHTML = studyView();
      app.querySelectorAll(".illustration").forEach(function (el) {
        applyIllustrationFocus(el, el.getAttribute("data-focus") || "");
      });
      focusTypedInput();
    } else if (state.screen === "results") {
      app.innerHTML = resultsView();
    } else if (state.screen === "glossary") {
      app.innerHTML = glossaryView();
      filterGlossary();
    }

    document.body.setAttribute("data-screen", state.screen);
    document.querySelectorAll("[data-nav='glossary']").forEach(function (btn) {
      btn.classList.toggle("is-active", state.screen === "glossary");
    });

    if (changed && !options.keepScroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function focusTypedInput() {
    if (!state.session || state.session.mode !== "schreiben" || state.session.answered) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const input = document.getElementById("typed-input");
    if (input && document.activeElement !== input) input.focus();
  }

  function homeView() {
    const stats = overallStats();
    const selectedCount = poolForSections().length;
    const n = state.settings.length === "all"
      ? selectedCount
      : Math.min(state.settings.length, selectedCount);
    const canStart = selectedCount > 0;

    const sectionChips = SECTIONS.map(function (section) {
      const terms = sectionTerms(section.id);
      const secure = terms.filter(function (v) {
        const s = state.progress.stats[v.id];
        return s && s.box >= 3;
      }).length;
      const selected = state.settings.sections.indexOf(section.id) !== -1;
      const pct = Math.round((secure / terms.length) * 100);
      return '<button class="section-chip' + (selected ? " is-on" : "") + '" ' +
        'data-action="toggle-section" data-section="' + section.id + '" aria-pressed="' + selected + '">' +
        '<span class="section-check">' + (selected ? ICONS.check : ICONS.plus) + "</span>" +
        '<span class="section-text"><strong>' + esc(section.short) + "</strong>" +
        "<small>" + terms.length + " Begriffe · " + secure + " sicher</small></span>" +
        '<span class="mini-bar"><i style="width:' + pct + '%"></i></span>' +
        "</button>";
    }).join("");

    const modes = [
      { id: "karten", icon: ICONS.cards, title: "Karteikarten", desc: "Umdrehen & selbst einschätzen" },
      { id: "quiz", icon: ICONS.quiz, title: "Multiple Choice", desc: "Vier Antworten, eine stimmt" },
      { id: "schreiben", icon: ICONS.type, title: "Schreiben", desc: "Begriff selbst eintippen" }
    ].map(function (m) {
      const on = state.settings.mode === m.id;
      return '<button class="mode-card' + (on ? " is-on" : "") + '" data-action="set-mode" ' +
        'data-mode="' + m.id + '" aria-pressed="' + on + '">' +
        '<span class="mode-icon">' + m.icon + "</span>" +
        '<span class="mode-body"><strong>' + m.title + "</strong><small>" + m.desc + "</small></span>" +
        '<span class="mode-dot"></span></button>';
    }).join("");

    const lengths = [
      { value: 10, label: "10" },
      { value: 20, label: "20" },
      { value: "all", label: "Alle · " + selectedCount }
    ].map(function (item) {
      const on = state.settings.length === item.value;
      return '<button class="seg-btn' + (on ? " is-on" : "") + '" data-action="set-length" ' +
        'data-length="' + item.value + '">' + item.label + "</button>";
    }).join("");

    const directions = [
      { value: "gemischt", label: "Gemischt" },
      { value: "t2d", label: "Begriff → Definition" },
      { value: "d2t", label: "Definition → Begriff" }
    ].map(function (item) {
      const on = state.settings.direction === item.value;
      return '<button class="seg-btn' + (on ? " is-on" : "") + '" data-action="set-direction" ' +
        'data-direction="' + item.value + '">' + item.label + "</button>";
    }).join("");

    return [
      '<section class="hero">',
        '<div class="hero-copy">',
          '<span class="eyebrow"><span class="dot"></span>Dein Lernset · ' + VOCAB.length + " Begriffe · 5 Themen</span>",
          "<h1>Zellorganellen,<br><em>die sitzen.</em></h1>",
          '<p class="hero-sub">Vokabeln für den Bio-Unterricht – mit beschriftungsfreien Bildern, ' +
          "drei Lernmodi und einem Fortschritt, der bleibt.</p>",
          '<div class="hero-stats">',
            '<div class="stat"><strong>' + stats.seen + "<span>/" + VOCAB.length + "</span></strong><small>gesehen</small></div>",
            '<div class="stat"><strong>' + stats.secure + "<span>/" + VOCAB.length + "</span></strong><small>sicher</small></div>",
            '<div class="stat"><strong>' + (stats.accuracy === null ? "–" : stats.accuracy + "<span>%</span>") + "</strong><small>Trefferquote</small></div>",
          "</div>",
          '<div class="hero-cta">',
            '<button class="btn btn-primary btn-lg" data-action="start"' + (canStart ? "" : " disabled") + ">" +
              ICONS.spark + "<span>Jetzt lernen</span>" + ICONS.arrow +
            "</button>",
            '<a class="btn btn-ghost btn-lg" href="#setup">Session anpassen</a>',
            '<p class="hero-cta-note">' +
              (canStart
                ? sessionCountLabel(n) + " · " + modeHomeLabel(state.settings.mode)
                : "Wähle unten mindestens ein Thema.") +
            "</p>",
          "</div>",
        "</div>",
        '<div class="hero-art">',
          '<div class="hero-glow"></div>',
          renderIllustration("cell", null),
          '<span class="float-tag float-a">' + ICONS.spark + " 3 Lernmodi</span>",
          '<span class="float-tag float-b">' + ICONS.eye + " ohne Beschriftung</span>",
        "</div>",
      "</section>",

      '<section class="setup" id="setup">',
        '<div class="setup-head">',
          "<div><span class=\"eyebrow\">Deine Session</span><h2>Wie möchtest du lernen?</h2></div>",
          '<button class="text-btn" data-action="toggle-all-sections">' +
            (allSectionsSelected() ? "Alle abwählen" : "Alle auswählen") + "</button>",
        "</div>",

        '<div class="setup-group">',
          '<div class="group-label"><span class="step">1</span><div><h3>Themen</h3>' +
          "<p>Wähle ein oder mehrere Gebiete.</p></div></div>",
          '<div class="section-grid">' + sectionChips + "</div>",
        "</div>",

        '<div class="setup-grid">',
          '<div class="setup-group">',
            '<div class="group-label"><span class="step">2</span><div><h3>Modus</h3>' +
            "<p>So werden die Begriffe abgefragt.</p></div></div>",
            '<div class="mode-grid">' + modes + "</div>",
          "</div>",
          '<div class="setup-group">',
            '<div class="group-label"><span class="step">3</span><div><h3>Umfang & Richtung</h3>' +
            "<p>Passe die Session an.</p></div></div>",
            '<div class="field"><span class="field-label">Karten pro Session</span><div class="seg">' + lengths + "</div></div>",
            '<div class="field"><span class="field-label">Richtung <small>Karten & Quiz</small></span><div class="seg seg-wrap">' + directions + "</div>",
            '<p class="field-note">Beim Schreiben wird immer die Definition gezeigt.</p></div>',
          "</div>",
        "</div>",

        '<div class="start-row">',
          '<button class="btn btn-primary btn-lg start-btn" data-action="start"' + (canStart ? "" : " disabled") + ">" +
            '<span class="start-icon">' + ICONS.spark + "</span>" +
            "<span>Session starten</span>" +
            '<span class="start-count">' + (canStart ? sessionCountLabel(n) : "Kein Thema gewählt") + "</span>" +
            ICONS.arrow +
          "</button>",
          '<p class="start-note">' + ICONS.eye + " Bilder sind beschriftungsfrei und verraten keine Antwort.</p>",
          '<button class="text-btn danger" data-action="reset-progress">Fortschritt zurücksetzen</button>',
        "</div>",
      "</section>"
    ].join("");
  }

  function studyView() {
    const s = state.session;
    if (!s) return "";
    const item = s.items[s.index];
    const term = byId.get(item.id);
    const section = sectionById.get(term.section);
    const dir = item.dir;
    const prompt = dir === "t2d" ? term.term : term.definition;
    const answer = dir === "t2d" ? term.definition : term.term;
    const answeredProgress = s.index + (s.answered ? 1 : 0);
    const pct = Math.round((answeredProgress / s.items.length) * 100);
    const isLast = s.index === s.items.length - 1;
    const color = SECTION_COLORS[term.section] || "#3d8b5f";

    let body = "";

    if (s.mode === "karten") {
      if (!s.revealed) {
        body = [
          '<div class="answer-zone">',
            '<button class="btn btn-primary btn-lg full" data-action="reveal">',
              "<span>Antwort zeigen</span><kbd>Leertaste</kbd>",
            "</button>",
            '<p class="micro center">Erst selbst überlegen – dann aufdecken.</p>',
          "</div>"
        ].join("");
      } else {
        body = [
          '<div class="answer-box">',
            '<span class="answer-label">' + (dir === "t2d" ? "Definition" : "Begriff") + "</span>",
            '<p class="answer-text">' + esc(answer) + "</p>",
          "</div>",
          '<div class="rate-block">',
            '<p class="micro center">Wie gut wusstest du es?</p>',
            '<div class="rate-row">',
              '<button class="btn rate-btn rate-bad" data-action="rate" data-value="bad">',
                '<span class="rate-ico">↻</span><span>Nochmal üben</span><kbd>1</kbd>',
              "</button>",
              '<button class="btn rate-btn rate-good" data-action="rate" data-value="good">',
                '<span class="rate-ico">✓</span><span>Gewusst</span><kbd>2</kbd>',
              "</button>",
            "</div>",
          "</div>"
        ].join("");
      }
    } else if (s.mode === "quiz") {
      const correctValue = dir === "t2d" ? term.definition : term.term;
      const correctIndex = s.options.indexOf(correctValue);
      const optionHtml = s.options.map(function (opt, i) {
        let cls = "option";
        let mark = "";
        if (s.answered) {
          if (i === correctIndex) { cls += " is-correct"; mark = "✓"; }
          else if (i === s.selected) { cls += " is-wrong"; mark = "×"; }
          else cls += " is-muted";
        }
        return '<button class="' + cls + '" data-action="choose" data-index="' + i + '"' +
          (s.answered ? " disabled" : "") + ">" +
          '<span class="option-key">' + "ABCD"[i] + "</span>" +
          '<span class="option-text">' + esc(opt) + "</span>" +
          (mark ? '<span class="option-mark">' + mark + "</span>" : "") +
          "</button>";
      }).join("");

      body = '<div class="options">' + optionHtml + "</div>";
      if (s.answered) {
        const good = s.resultType === "correct";
        body += '<div class="feedback ' + (good ? "good" : "bad") + '" role="status">' +
          '<span class="feedback-ico">' + (good ? "✓" : "×") + "</span>" +
          "<div><strong>" + (good ? "Richtig!" : "Nicht ganz.") + "</strong>" +
          (good ? "" : "<span>Richtig ist: <b>" + esc(correctValue) + "</b></span>") +
          "</div></div>";
        body += nextButton(isLast);
      } else {
        body += '<p class="micro center">Wähle die richtige Antwort · Tasten A–D</p>';
      }
    } else {
      const placeholder = "Begriff eingeben …";
      body = '<form class="typing-form" id="typing-form" autocomplete="off">' +
        '<div class="input-row">' +
          '<input id="typed-input" name="typed" type="text" value="' + esc(s.typed) + '" ' +
          'placeholder="' + placeholder + '" autocomplete="off" autocapitalize="off" ' +
          'spellcheck="false" aria-label="Antwort eingeben"' + (s.answered ? " disabled" : "") + ">" +
          (s.answered ? "" : '<button class="btn btn-primary" type="submit">Prüfen</button>') +
        "</div>";
      if (!s.answered) {
        body += '<div class="typing-tools">' +
          '<button type="button" class="text-btn" data-action="hint"' + (s.hintUsed ? " disabled" : "") + ">" +
          (s.hintUsed ? "Tipp angezeigt" : "Tipp anzeigen") + "</button>" +
          (s.hintUsed ? '<span class="hint-pattern">' + esc(hintPattern(term)) + "</span>" : "") +
          "</div>";
      }
      body += "</form>";

      if (s.answered) {
        const good = s.resultType !== "wrong";
        const close = s.resultType === "close";
        const answerBox = [
          '<div class="answer-box">',
            '<span class="answer-label">Lösung</span>',
            '<p class="answer-text">' + esc(term.term) + "</p>",
            (s.typed && !good ? '<p class="answer-given">Deine Antwort: <s>' + esc(s.typed) + "</s></p>" : ""),
            (close ? '<p class="answer-given">Kleiner Tippfehler – zählt trotzdem als richtig.</p>' : ""),
          "</div>"
        ].join("");
        const feedbackTitle = !good ? "Leider falsch." : close ? "Fast wörtlich richtig!" : "Richtig!";
        const feedbackText = !good ? "Schau dir die Lösung noch einmal an." : close ? "Kleiner Tippfehler – kein Problem." : "Sitzt.";
        body += '<div class="feedback ' + (good ? "good" : "bad") + '" role="status">' +
          '<span class="feedback-ico">' + (good ? "✓" : "×") + "</span>" +
          "<div><strong>" + feedbackTitle + "</strong>" +
          "<span>" + feedbackText + "</span></div></div>";
        body += answerBox;
        body += nextButton(isLast);
      }
    }

    return [
      '<div class="study-shell">',
        '<div class="study-top">',
          '<button class="icon-btn" data-action="quit" title="Session beenden" aria-label="Session beenden">×</button>',
          '<div class="study-progress">',
            '<div class="study-meta"><span>Frage ' + (s.index + 1) + " von " + s.items.length + "</span>" +
            '<span class="streak' + (s.streak > 0 ? " is-hot" : "") + '">' + ICONS.flame + " " + s.streak + "</span></div>",
            '<div class="bar"><i style="width:' + pct + '%"></i></div>',
          "</div>",
          '<button class="btn btn-ghost btn-sm restart-btn" data-action="restart" title="Session neu starten">' +
            ICONS.refresh + "<span>Neu starten</span></button>",
        "</div>",

        '<article class="study-card">',
          '<div class="card-head">',
            '<span class="section-tag"><i style="background:' + color + '"></i>' + esc(section.name) + "</span>",
            '<div class="card-tools">',
              '<span class="mode-tag">' + modeLabel(s.mode) + "</span>",
              '<button class="chip-toggle' + (state.settings.imageHint ? " is-on" : "") + '" ' +
                'data-action="toggle-hint" aria-pressed="' + state.settings.imageHint + '">' +
                (state.settings.imageHint ? ICONS.eye : ICONS.eyeOff) + " Bild</button>",
            "</div>",
          "</div>",

          '<div class="prompt-block">',
            '<span class="prompt-label">' + (dir === "t2d" ? "Begriff" : "Definition") + "</span>",
            '<h1 class="prompt' + (dir === "t2d" ? "" : " is-def") + '">' + esc(prompt) + "</h1>",
            (s.mode === "schreiben" && !s.answered
              ? '<p class="prompt-help">Welcher Begriff passt dazu?</p>'
              : ""),
          "</div>",

          state.settings.imageHint ? renderIllustration(term.image, term.part) : "",

          body,
        "</article>",
      "</div>"
    ].join("");
  }

  function nextButton(isLast) {
    return '<button class="btn btn-primary btn-lg full next-btn" data-action="next">' +
      "<span>" + (isLast ? "Ergebnis ansehen" : "Weiter") + "</span>" + ICONS.arrow + "</button>";
  }

  function resultsView() {
    const s = state.session;
    if (!s) return "";
    const total = s.items.length;
    const pct = total ? Math.round((s.correct / total) * 100) : 0;
    const seconds = Math.max(1, Math.round((Date.now() - s.startedAt) / 1000));
    const minutes = Math.floor(seconds / 60);
    const timeLabel = minutes > 0 ? minutes + " min " + (seconds % 60) + " s" : seconds + " s";
    const wrong = s.results.filter(function (r) { return !r.correct; });
    const headline = pct === 100 ? "Perfekt!" : pct >= 70 ? "Stark gemacht!" : pct >= 40 ? "Guter Anfang!" : "Weiter üben lohnt sich.";
    const sub = pct === 100
      ? "Alle Begriffe sitzen – du kannst die nächste Runde starten."
      : pct >= 70
        ? "Das meiste sitzt schon. Die Fehler kannst du direkt wiederholen."
        : "Schau dir die falschen Begriffe noch einmal an – dann klappt es besser.";

    const wrongList = wrong.length
      ? '<div class="wrong-block">' +
          '<h3>Das solltest du noch einmal ansehen <span>' + wrong.length + "</span></h3>" +
          '<div class="wrong-list">' +
          wrong.map(function (r) {
            const t = byId.get(r.id);
            return '<div class="wrong-item"><div><strong>' + esc(t.term) + "</strong>" +
              "<p>" + esc(t.definition) + "</p></div></div>";
          }).join("") +
          "</div></div>"
      : "";

    return [
      '<div class="results-shell">',
        '<div class="results-card">',
          '<div class="result-emoji">' + (pct === 100 ? "🎉" : pct >= 70 ? "🌿" : "📚") + "</div>",
          '<span class="eyebrow">Session beendet</span>',
          "<h1>" + headline + "</h1>",
          '<p class="results-sub">' + sub + "</p>",

          '<div class="score-row">',
            '<div class="score-ring" style="--pct:' + pct + '"><div class="score-inner"><strong>' + pct + "<span>%</span></strong><small>richtig</small></div></div>",
            '<div class="result-stats">',
              '<div class="result-stat"><span class="result-ico good">✓</span><div><strong>' + s.correct + "</strong><small>richtig</small></div></div>",
              '<div class="result-stat"><span class="result-ico bad">×</span><div><strong>' + s.wrong + "</strong><small>falsch</small></div></div>",
              '<div class="result-stat"><span class="result-ico neutral">' + ICONS.flame + "</span><div><strong>" + s.bestStreak + "</strong><small>beste Serie</small></div></div>",
              '<div class="result-stat"><span class="result-ico neutral">' + ICONS.target + "</span><div><strong>" + timeLabel + "</strong><small>Zeit</small></div></div>",
            "</div>",
          "</div>",

          wrongList,

          '<div class="result-actions">',
            '<button class="btn btn-primary btn-lg" data-action="again">' + ICONS.refresh + "<span>Nochmal lernen</span></button>",
            (wrong.length ? '<button class="btn btn-soft btn-lg" data-action="retry-wrong">Fehler wiederholen · ' + wrong.length + "</button>" : ""),
            '<button class="btn btn-ghost btn-lg" data-action="home">Zur Übersicht</button>',
          "</div>",
        "</div>",
      "</div>"
    ].join("");
  }

  function glossaryView() {
    const groups = SECTIONS.map(function (section) {
      const terms = sectionTerms(section.id);
      return '<section class="gloss-group" data-section="' + section.id + '">' +
        '<div class="gloss-head"><h2><i style="background:' + SECTION_COLORS[section.id] + '"></i>' +
        esc(section.name) + "</h2><span>" + terms.length + " Begriffe</span></div>" +
        '<div class="gloss-grid">' +
        terms.map(function (v) {
          return '<article class="gloss-entry" data-search="' +
            esc((v.term + " " + v.definition).toLowerCase()) + '">' +
            "<h3>" + esc(v.term) + "</h3><p>" + esc(v.definition) + "</p></article>";
        }).join("") +
        "</div></section>";
    }).join("");

    return [
      '<div class="page-shell">',
        '<div class="page-head">',
          '<button class="btn btn-ghost" data-action="home">← Zurück</button>',
          '<span class="eyebrow">Nachschlagen</span>',
          "<h1>Spickzettel</h1>",
          "<p>Alle " + VOCAB.length + " Begriffe auf einen Blick – ohne Wertung, ohne Fortschritt.</p>",
          '<div class="search-box">' + ICONS.book +
            '<input id="glossary-search" type="search" placeholder="Begriff oder Definition suchen …" ' +
            'value="' + esc(state.glossaryQuery) + '" aria-label="Begriffe durchsuchen">' +
          "</div>",
        "</div>",
        '<div class="gloss-wrap">' + groups + "</div>",
        '<p class="empty" id="gloss-empty" hidden>Keine Treffer – versuche einen anderen Suchbegriff.</p>',
      "</div>"
    ].join("");
  }

  function filterGlossary() {
    const query = (state.glossaryQuery || "").trim().toLowerCase();
    let visible = 0;
    app.querySelectorAll(".gloss-entry").forEach(function (el) {
      const match = !query || el.getAttribute("data-search").indexOf(query) !== -1;
      el.hidden = !match;
      if (match) visible++;
    });
    app.querySelectorAll(".gloss-group").forEach(function (group) {
      const hasVisible = Array.prototype.some.call(
        group.querySelectorAll(".gloss-entry"),
        function (el) { return !el.hidden; }
      );
      group.hidden = !hasVisible;
    });
    const empty = document.getElementById("gloss-empty");
    if (empty) empty.hidden = visible > 0;
  }

  /* ---------------------------------------------------------
     Navigation & Aktionen
     --------------------------------------------------------- */
  function confirmLeaveSession() {
    if (state.session && state.screen === "study" && state.session.results.length > 0) {
      return window.confirm("Session beenden? Dein gelernter Fortschritt bleibt gespeichert.");
    }
    return true;
  }

  function goHome() {
    if (!confirmLeaveSession()) return;
    state.session = null;
    state.screen = "home";
    render();
  }

  function openGlossary() {
    if (!confirmLeaveSession()) return;
    state.session = null;
    state.screen = "glossary";
    render();
  }

  function resetProgress() {
    if (!window.confirm("Gesamten Lernfortschritt wirklich zurücksetzen?")) return;
    state.progress = { stats: {} };
    saveProgress();
    render();
  }

  /* ---------------------------------------------------------
     Events
     --------------------------------------------------------- */
  document.addEventListener("click", function (event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const action = target.getAttribute("data-action");
    const s = state.session;

    switch (action) {
      case "home":
        goHome();
        break;
      case "glossary":
        openGlossary();
        break;
      case "toggle-section": {
        const id = target.getAttribute("data-section");
        const current = state.settings.sections.slice();
        const index = current.indexOf(id);
        if (index === -1) current.push(id); else current.splice(index, 1);
        state.settings.sections = current;
        saveSettings();
        render();
        break;
      }
      case "toggle-all-sections":
        state.settings.sections = allSectionsSelected() ? [] : SECTIONS.map(function (sec) { return sec.id; });
        saveSettings();
        render();
        break;
      case "set-mode":
        state.settings.mode = target.getAttribute("data-mode");
        saveSettings();
        render();
        break;
      case "set-direction":
        state.settings.direction = target.getAttribute("data-direction");
        saveSettings();
        render();
        break;
      case "set-length": {
        const raw = target.getAttribute("data-length");
        state.settings.length = raw === "all" ? "all" : Number(raw);
        saveSettings();
        render();
        break;
      }
      case "start":
        startFromSettings();
        break;
      case "reset-progress":
        resetProgress();
        break;
      case "quit":
        goHome();
        break;
      case "restart":
        restartSession();
        break;
      case "toggle-hint":
        state.settings.imageHint = !state.settings.imageHint;
        saveSettings();
        render({ keepScroll: true });
        break;
      case "reveal":
        if (s) {
          s.revealed = true;
          render({ keepScroll: true });
        }
        break;
      case "rate":
        rateCard(target.getAttribute("data-value"));
        break;
      case "choose":
        chooseOption(Number(target.getAttribute("data-index")));
        break;
      case "next":
        nextItem();
        break;
      case "hint":
        if (s) {
          s.hintUsed = true;
          render({ keepScroll: true });
        }
        break;
      case "again": {
        if (!s) break;
        const terms = s.items.map(function (item) { return byId.get(item.id); });
        buildSession(terms, { mode: s.mode, direction: s.direction });
        break;
      }
      case "retry-wrong": {
        if (!s) break;
        const seen = {};
        const terms = [];
        s.results.forEach(function (r) {
          if (!r.correct && !seen[r.id]) {
            seen[r.id] = true;
            terms.push(byId.get(r.id));
          }
        });
        if (terms.length) buildSession(terms, { mode: s.mode, direction: s.direction });
        break;
      }
      default:
        break;
    }
  });

  document.addEventListener("submit", function (event) {
    if (event.target && event.target.id === "typing-form") {
      event.preventDefault();
      checkTyped();
    }
  });

  document.addEventListener("input", function (event) {
    if (event.target.id === "typed-input" && state.session) {
      state.session.typed = event.target.value;
    }
    if (event.target.id === "glossary-search") {
      state.glossaryQuery = event.target.value;
      filterGlossary();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (state.screen !== "study" || !state.session) return;
    const s = state.session;
    const tag = event.target.tagName;
    const inField = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if (event.key === "Escape" && !inField) {
      event.preventDefault();
      goHome();
      return;
    }

    if (s.mode === "karten") {
      if (!s.revealed && event.code === "Space" && !inField) {
        event.preventDefault();
        s.revealed = true;
        render({ keepScroll: true });
        return;
      }
      if (s.revealed && !s.answered && (event.key === "1" || event.key === "2") && !inField) {
        event.preventDefault();
        rateCard(event.key === "2" ? "good" : "bad");
        return;
      }
    }

    if (s.mode === "quiz") {
      if (!s.answered) {
        const key = event.key.toLowerCase();
        let index = -1;
        if (/^[1-4]$/.test(key)) index = Number(key) - 1;
        else if (/^[a-d]$/.test(key)) index = key.charCodeAt(0) - 97;
        if (index >= 0 && index < s.options.length && !inField) {
          event.preventDefault();
          chooseOption(index);
        }
        return;
      }
      if (event.key === "Enter" && !inField) {
        event.preventDefault();
        nextItem();
      }
      return;
    }

    if (s.mode === "schreiben" && s.answered && event.key === "Enter" && !inField) {
      event.preventDefault();
      nextItem();
    }
  });

  /* ---------------------------------------------------------
     Start
     --------------------------------------------------------- */
  render();
})();
