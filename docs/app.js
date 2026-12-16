(() => {
  const CFG = window.EXPERIMENT_CONFIG || {};
  const DATA = window.EXPERIMENT_DATA;
  const STORAGE_KEY = "diff_exp_sessions_v1";
  const ACTIVE_KEY = "diff_exp_active_session_v1";

  const params = new URLSearchParams(window.location.search);
  const isPilot = params.get("pilot") === "1";
  const isAdmin = params.get("admin") === "1";
  if (params.get("reset") === "1") {
    localStorage.removeItem(ACTIVE_KEY);
  }
  const trackParam = params.get("track");
  const langParam = params.get("lang");

  const I18N = {
    en: {
      brand: "Change Review Study · USI",
      pilot: "Pilot",
      trackCode: "Code Track",
      trackText: "Rules Track",
      wTitle: "Check Short Changes (~4 min)",
      wSub: 'We are studying how clearly different layouts show edits to short everyday rules or simple code. <strong>No programming knowledge is needed.</strong>',
      s1t: "Quick profile",
      s1d: "A few short questions to match you with everyday rules or code (~30 sec).",
      s2t: "1 warm-up example",
      s2d: "See how the change views work before the study begins.",
      s3t: "16 short checks",
      s3d: "Compare a request with an edit and answer <strong>Yes</strong> or <strong>No</strong>.",
      consent: "I agree to participate voluntarily. My answers and response times are recorded anonymously for a university course study.",
      start: "Start",
      iTitle: "Quick Background",
      iSub: "All answers are anonymous.",
      lblTrack: "Which version would you like to review?",
      optText: '<strong>Everyday rules (recommended if unsure)</strong><br /><span style="font-size: 0.84rem; color: var(--muted);">Short plain-language rules like ticket prices or store policies.</span>',
      optCode: '<strong>Simple Python code</strong><br /><span style="font-size: 0.84rem; color: var(--muted);">Short 10-line snippets (variables and <code>if</code> checks).</span>',
      lblAge: "Age group",
      lblGender: "Gender",
      lblField: "Main field of study / work",
      lblProg: "Programming experience",
      lblDiff: "How often do you use change-comparison views (e.g., Word Track Changes, Google Docs suggestions, GitHub diffs)?",
      back: "Back",
      cont: "Continue",
      errTrack: "Please choose Everyday rules or Simple Python code.",
      pLabel: "Warm-up Example",
      pUnscored: "Unscored",
      reqTag: "Requested Change",
      question: "Does this modification implement the request without introducing any unintended changes?",
      yes: "Yes",
      yesSub: "Only the requested change",
      no: "No",
      noSub: "Something else changed or is wrong",
      walkthroughPrefix: "Example walkthrough:",
      walkthroughSuffix: "During the next 16 tasks, your answer will be saved right away with no messages.",
      beginTasks: "Begin 16 Tasks →",
      kbdHint: "Tip: You can press <strong>Y</strong> or <strong>N</strong> on a keyboard.",
      diffTitle: "Proposed Changes",
      removed: "- removed",
      added: "+ added",
      before: "Before",
      after: "After",
      doneTitle: "Thank you!",
      doneSub: "All 16 responses have been recorded anonymously. Thank you for helping with this study!",
      csvFallbackNote: "If you opened this study remotely, please click Download CSV below and return the file to the researcher.",
      downloadCsv: "Download CSV",
      emailCsv: "Send via Email",
      nextParticipant: "Start Next Participant",
      selectPlaceholder: "Select…",
      ageOptions: [
        ["18-24", "18–24"],
        ["25-34", "25–34"],
        ["35-44", "35–44"],
        ["45-54", "45–54"],
        ["55+", "55+"],
        ["prefer_not_to_say", "Prefer not to say"],
      ],
      genderOptions: [
        ["woman", "Woman"],
        ["man", "Man"],
        ["non_binary", "Non-binary"],
        ["prefer_not_to_say", "Prefer not to say"],
      ],
      fieldOptions: [
        ["business_econ", "Business / Economics / Finance"],
        ["humanities_social", "Humanities / Social Sciences / Law"],
        ["cs_se", "Computer Science / Software Engineering"],
        ["other_stem", "Other Science / Engineering / Math"],
        ["other", "Other"],
      ],
      progOptions: [
        ["none", "None"],
        ["lt_1yr", "Less than 1 year"],
        ["1_3yr", "1–3 years"],
        ["gt_3yr", "More than 3 years"],
      ],
      diffOptions: [
        ["never", "Never"],
        ["rarely", "Rarely"],
        ["occasionally", "Occasionally"],
        ["regularly", "Regularly"],
      ],
    },
    it: {
      brand: "Studio sulla Revisione dei Cambiamenti · USI",
      pilot: "Pilota",
      trackCode: "Traccia Codice",
      trackText: "Traccia Regole",
      wTitle: "Verifica Brevi Modifiche (~4 min)",
      wSub: 'Stiamo studiando quanto chiaramente diverse visualizzazioni mostrano modifiche a brevi regole quotidiane o semplice codice. <strong>Non serve saper programmare.</strong>',
      s1t: "Profilo rapido",
      s1d: "Poche domande veloci per assegnarti le regole quotidiane o il codice (~30 sec).",
      s2t: "1 esempio iniziale",
      s2d: "Vedi come funzionano le schermate prima di iniziare.",
      s3t: "16 brevi verifiche",
      s3d: "Confronta una richiesta con una modifica e rispondi <strong>Sì</strong> o <strong>No</strong>.",
      consent: "Accetto di partecipare volontariamente. Le mie risposte e i tempi sono registrati in forma anonima per uno studio universitario.",
      start: "Inizia",
      iTitle: "Informazioni di Base",
      iSub: "Tutte le risposte sono anonime.",
      lblTrack: "Quale versione preferisci controllare?",
      optText: '<strong>Regole quotidiane (consigliato nel dubbio)</strong><br /><span style="font-size: 0.84rem; color: var(--muted);">Brevi regole in linguaggio semplice (es. prezzi biglietti, orari).</span>',
      optCode: '<strong>Semplice codice Python</strong><br /><span style="font-size: 0.84rem; color: var(--muted);">Brevi frammenti da 10 righe (variabili e condizioni <code>if</code>).</span>',
      lblAge: "Fascia d'età",
      lblGender: "Genere",
      lblField: "Ambito principale di studio / lavoro",
      lblProg: "Esperienza di programmazione",
      lblDiff: "Quanto spesso usi viste di confronto modifiche (es. Revisioni di Word, suggerimenti Google Docs, GitHub diff)?",
      back: "Indietro",
      cont: "Continua",
      errTrack: "Seleziona Regole quotidiane oppure Semplice codice Python.",
      pLabel: "Esempio Iniziale",
      pUnscored: "Non valutato",
      reqTag: "Modifica Richiesta",
      question: "Questa modifica implementa la richiesta senza introdurre cambiamenti indesiderati?",
      yes: "Sì",
      yesSub: "Solo la modifica richiesta",
      no: "No",
      noSub: "C'è un'altra modifica o un errore",
      walkthroughPrefix: "Spiegazione dell'esempio:",
      walkthroughSuffix: "Nelle prossime 16 schermate la risposta verrà salvata subito senza messaggi.",
      beginTasks: "Inizia le 16 Verifiche →",
      kbdHint: "Suggerimento: puoi premere <strong>Y</strong> (Sì) o <strong>N</strong> (No) da tastiera.",
      diffTitle: "Modifiche Proposte",
      removed: "- rimosso",
      added: "+ aggiunto",
      before: "Prima",
      after: "Dopo",
      doneTitle: "Grazie!",
      doneSub: "Tutte le 16 risposte sono state salvate in forma anonima. Grazie per l'aiuto!",
      csvFallbackNote: "Se hai aperto questo studio da remoto, scarica il file CSV qui sotto e restituiscilo allo studente.",
      downloadCsv: "Scarica CSV",
      emailCsv: "Invia via Email",
      nextParticipant: "Nuovo Partecipante",
      selectPlaceholder: "Seleziona…",
      ageOptions: [
        ["18-24", "18–24"],
        ["25-34", "25–34"],
        ["35-44", "35–44"],
        ["45-54", "45–54"],
        ["55+", "55+"],
        ["prefer_not_to_say", "Preferisco non dirlo"],
      ],
      genderOptions: [
        ["woman", "Donna"],
        ["man", "Uomo"],
        ["non_binary", "Non binario"],
        ["prefer_not_to_say", "Preferisco non dirlo"],
      ],
      fieldOptions: [
        ["business_econ", "Economia / Finanza / Management"],
        ["humanities_social", "Scienze Umane / Sociali / Giurisprudenza"],
        ["cs_se", "Informatica / Ingegneria del Software"],
        ["other_stem", "Altre Scienze / Ingegneria / Matematica"],
        ["other", "Altro"],
      ],
      progOptions: [
        ["none", "Nessuna"],
        ["lt_1yr", "Meno di 1 anno"],
        ["1_3yr", "1–3 anni"],
        ["gt_3yr", "Più di 3 anni"],
      ],
      diffOptions: [
        ["never", "Mai"],
        ["rarely", "Raramente"],
        ["occasionally", "Ogni tanto"],
        ["regularly", "Regolarmente"],
      ],
    },
  };

  const state = {
    lang: langParam === "it" ? "it" : "en",
    participant: null,
    tasks: [],
    recordedTrials: [],
    currentIndex: 0,
    taskShownAt: 0,
    isSubmitting: false,
    practiceData: null,
    practiceAnswered: false,
    activeScreen: "welcome",
  };

  const screens = {
    welcome: document.getElementById("screen-welcome"),
    intake: document.getElementById("screen-intake"),
    practice: document.getElementById("screen-practice"),
    task: document.getElementById("screen-task"),
    done: document.getElementById("screen-done"),
  };

  function t() {
    return I18N[state.lang];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function populateSelect(id, options, placeholder) {
    const sel = document.getElementById(id);
    const prev = sel.value;
    sel.innerHTML = `<option value="">${escapeHtml(placeholder)}</option>` +
      options.map(([val, lbl]) => `<option value="${val}">${escapeHtml(lbl)}</option>`).join("");
    if (prev && options.some(([val]) => val === prev)) {
      sel.value = prev;
    }
  }

  function applyLanguage() {
    const L = t();
    document.documentElement.lang = state.lang;
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === state.lang);
    });

    document.getElementById("ui-brand").textContent = L.brand;
    document.getElementById("pilot-badge").textContent = L.pilot;
    if (state.participant) {
      document.getElementById("track-badge").textContent =
        state.participant.track === "code" ? L.trackCode : L.trackText;
    }

    document.getElementById("ui-w-title").textContent = L.wTitle;
    document.getElementById("ui-w-sub").innerHTML = L.wSub;
    document.getElementById("ui-s1-t").textContent = L.s1t;
    document.getElementById("ui-s1-d").textContent = L.s1d;
    document.getElementById("ui-s2-t").textContent = L.s2t;
    document.getElementById("ui-s2-d").textContent = L.s2d;
    document.getElementById("ui-s3-t").textContent = L.s3t;
    document.getElementById("ui-s3-d").innerHTML = L.s3d;
    document.getElementById("ui-consent").textContent = L.consent;
    document.getElementById("btn-to-intake").textContent = L.start;

    document.getElementById("ui-i-title").textContent = L.iTitle;
    document.getElementById("ui-i-sub").textContent = L.iSub;
    document.getElementById("ui-lbl-track").textContent = L.lblTrack;
    document.getElementById("ui-opt-text").innerHTML = L.optText;
    document.getElementById("ui-opt-code").innerHTML = L.optCode;
    document.getElementById("ui-lbl-age").textContent = L.lblAge;
    document.getElementById("ui-lbl-gender").textContent = L.lblGender;
    document.getElementById("ui-lbl-field").textContent = L.lblField;
    document.getElementById("ui-lbl-prog").textContent = L.lblProg;
    document.getElementById("ui-lbl-diff").textContent = L.lblDiff;
    document.getElementById("btn-back-welcome").textContent = L.back;
    document.getElementById("btn-submit-intake").textContent = L.cont;

    populateSelect("age_group", L.ageOptions, L.selectPlaceholder);
    populateSelect("gender", L.genderOptions, L.selectPlaceholder);
    populateSelect("background_field", L.fieldOptions, L.selectPlaceholder);
    populateSelect("programming_experience", L.progOptions, L.selectPlaceholder);
    populateSelect("diff_familiarity", L.diffOptions, L.selectPlaceholder);

    document.getElementById("ui-p-label").textContent = L.pLabel;
    document.getElementById("ui-p-unscored").textContent = L.pUnscored;
    document.getElementById("ui-req-tag-p").textContent = L.reqTag;
    document.getElementById("ui-req-tag-t").textContent = L.reqTag;
    document.getElementById("ui-q-p").textContent = L.question;
    document.getElementById("ui-q-t").textContent = L.question;
    document.getElementById("ui-yes-p").textContent = L.yes;
    document.getElementById("ui-yes-sub-p").textContent = L.yesSub;
    document.getElementById("ui-no-p").textContent = L.no;
    document.getElementById("ui-no-sub-p").textContent = L.noSub;
    document.getElementById("ui-yes-t").textContent = L.yes;
    document.getElementById("ui-yes-sub-t").textContent = L.yesSub;
    document.getElementById("ui-no-t").textContent = L.no;
    document.getElementById("ui-no-sub-t").textContent = L.noSub;
    document.getElementById("btn-start-experiment").textContent = L.beginTasks;
    document.getElementById("ui-kbd-hint").innerHTML = L.kbdHint;

    document.getElementById("ui-done-title").textContent = L.doneTitle;
    document.getElementById("ui-done-sub").textContent = L.doneSub;
    document.getElementById("ui-csv-fallback-note").textContent = L.csvFallbackNote;
    document.getElementById("btn-download-csv").textContent = L.downloadCsv;
    document.getElementById("btn-email-csv").textContent = L.emailCsv;
    document.getElementById("btn-next-participant").textContent = L.nextParticipant;
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("hidden", key !== name);
    });
    state.activeScreen = name;
    document.getElementById("lang-switch").classList.toggle(
      "hidden",
      name === "practice" || name === "task"
    );
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderDiff(container, { layout, track, beforeLines, afterLines }) {
    const L = t();
    const bodyClass = track === "code" ? "diff-body-code" : "diff-body-text";

    if (layout === "unified") {
      const rows = [];
      const n = Math.max(beforeLines.length, afterLines.length);
      for (let i = 0; i < n; i++) {
        const b = beforeLines[i] ?? "";
        const a = afterLines[i] ?? "";
        if (b === a) {
          rows.push(
            `<div class="unified-line line-ctx">` +
              `<span class="u-marker">&nbsp;</span>` +
              `<span class="u-content">${escapeHtml(b)}</span>` +
            `</div>`
          );
        } else {
          if (i < beforeLines.length) {
            rows.push(
              `<div class="unified-line line-del">` +
                `<span class="u-marker">-</span>` +
                `<span class="u-content">${escapeHtml(b)}</span>` +
              `</div>`
            );
          }
          if (i < afterLines.length) {
            rows.push(
              `<div class="unified-line line-add">` +
                `<span class="u-marker">+</span>` +
                `<span class="u-content">${escapeHtml(a)}</span>` +
              `</div>`
            );
          }
        }
      }

      container.innerHTML = `
        <div class="diff-box">
          <div class="diff-header">
            <span>${escapeHtml(L.diffTitle)}</span>
            <span class="diff-legend">
              <span class="leg-del">${escapeHtml(L.removed)}</span>
              <span class="leg-add">${escapeHtml(L.added)}</span>
            </span>
          </div>
          <div class="${bodyClass}">${rows.join("")}</div>
        </div>
      `;
      return;
    }

    const n = Math.max(beforeLines.length, afterLines.length);
    const cellRows = [];
    for (let i = 0; i < n; i++) {
      const b = beforeLines[i] ?? "";
      const a = afterLines[i] ?? "";
      const changed = b !== a;
      const leftCls = changed ? "line-del" : "line-ctx";
      const rightCls = changed ? "line-add" : "line-ctx";
      const lineNum = i + 1;

      cellRows.push(`
        <div class="sbs-cell left ${leftCls}">
          <span class="sbs-linenum">${lineNum}</span>
          <span class="sbs-content">${escapeHtml(b)}</span>
        </div>
        <div class="sbs-cell ${rightCls}">
          <span class="sbs-linenum">${lineNum}</span>
          <span class="sbs-content">${escapeHtml(a)}</span>
        </div>
      `);
    }

    container.innerHTML = `
      <div class="diff-box">
        <div class="diff-header">
          <span>${escapeHtml(L.diffTitle)}</span>
        </div>
        <div class="sbs-grid ${bodyClass}">
          <div class="sbs-col-header left">${escapeHtml(L.before)}</div>
          <div class="sbs-col-header">${escapeHtml(L.after)}</div>
          ${cellRows.join("")}
        </div>
      </div>
    `;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function randomParticipantId() {
    const chars = "0123456789ABCDEF";
    let out = "P-";
    for (let i = 0; i < 8; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function nextBalancedForm(track) {
    // Alternate AB/BA locally on shared devices, or start 50/50 randomly for first visitor
    const key = `diff_exp_form_toggle_${track}`;
    const prev = localStorage.getItem(key);
    const next = prev ? (prev === "AB" ? "BA" : "AB") : (Math.random() < 0.5 ? "AB" : "BA");
    localStorage.setItem(key, next);
    return next;
  }

  function buildPlan(track, formId, lang) {
    const items = DATA.scenarios.map((s) => {
      const layout =
        formId === "AB"
          ? s.half === "A" ? "unified" : "side_by_side"
          : s.half === "A" ? "side_by_side" : "unified";
      const material = track === "code" ? s.code : (lang === "it" ? s.text_it : s.text);
      const reqText = lang === "it" ? s.request_it : s.request;
      return {
        scenario_id: s.id,
        half: s.half,
        domain: s.domain,
        diff_layout: layout,
        request: reqText,
        before_lines: material.before_lines,
        after_lines: material.after_lines,
        expected_answer: s.expected_answer,
      };
    });

    const shuffled = shuffleArray(items);
    shuffled.forEach((tItem, idx) => {
      tItem.task_order = idx + 1;
    });
    return shuffled;
  }

  function trialsToCsv(rows) {
    const headers = [
      "participant_id",
      "track",
      "form_id",
      "scenario_id",
      "half",
      "task_order",
      "diff_layout",
      "expected_answer",
      "participant_answer",
      "is_correct",
      "response_time_ms",
      "submitted_at",
      "can_read_code",
      "programming_experience",
      "diff_familiarity",
      "age_group",
      "gender",
      "background_field",
      "language",
      "is_pilot",
    ];
    const esc = (v) => {
      const s = String(v ?? "");
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [headers.join(",")];
    rows.forEach((r) => {
      lines.push(headers.map((h) => esc(r[h])).join(","));
    });
    return lines.join("\n") + "\n";
  }

  function getSavedSessions() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveActiveProgress(phase) {
    if (!state.participant) return;
    try {
      localStorage.setItem(
        ACTIVE_KEY,
        JSON.stringify({
          phase,
          lang: state.lang,
          participant: state.participant,
          tasks: state.tasks,
          recordedTrials: state.recordedTrials,
          currentIndex: state.currentIndex,
          savedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  function clearActiveProgress() {
    localStorage.removeItem(ACTIVE_KEY);
  }

  function restoreActiveProgress() {
    try {
      const raw = localStorage.getItem(ACTIVE_KEY);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || !saved.participant || !Array.isArray(saved.tasks)) return false;
      if (saved.currentIndex >= saved.tasks.length) {
        clearActiveProgress();
        return false;
      }

      state.lang = saved.lang === "it" ? "it" : "en";
      state.participant = saved.participant;
      state.tasks = saved.tasks;
      state.recordedTrials = Array.isArray(saved.recordedTrials) ? saved.recordedTrials : [];
      state.currentIndex = Number(saved.currentIndex) || 0;

      applyLanguage();
      const L = t();
      const trackBadge = document.getElementById("track-badge");
      trackBadge.textContent = state.participant.track === "code" ? L.trackCode : L.trackText;
      trackBadge.classList.remove("hidden");

      if (saved.phase === "task") {
        showCurrentTask();
      } else {
        loadPractice();
        showScreen("practice");
      }
      return true;
    } catch {
      clearActiveProgress();
      return false;
    }
  }

  function updateAdminBar() {
    if (!isAdmin) return;
    const bar = document.getElementById("admin-export-bar");
    bar.classList.remove("hidden");
    const sessions = getSavedSessions();
    document.getElementById("admin-session-count").textContent =
      `${sessions.length} completed session(s) stored in this browser`;
  }

  if (isAdmin) {
    updateAdminBar();
    document.getElementById("btn-export-all-local").addEventListener("click", () => {
      const sessions = getSavedSessions();
      const allRows = sessions.flatMap((s) => s.trials || []);
      if (allRows.length === 0) return;
      const csvText = trialsToCsv(allRows);
      const blob = new Blob([csvText], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "experiment_trials_local.csv";
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById("btn-clear-local").addEventListener("click", () => {
      if (confirm("Clear all locally saved sessions in this browser?")) {
        localStorage.removeItem(STORAGE_KEY);
        updateAdminBar();
      }
    });
  }

  function applyTrackPreset() {
    if (trackParam === "code" || trackParam === "text") {
      const radio = document.querySelector(
        `input[name="can_read_code"][value="${trackParam === "code" ? "yes" : "no"}"]`
      );
      if (radio) radio.checked = true;
    }
  }

  // Initialization
  if (isPilot) {
    document.getElementById("pilot-badge").classList.remove("hidden");
  }
  applyLanguage();
  applyTrackPreset();
  restoreActiveProgress();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.getAttribute("data-lang");
      if (nextLang === "en" || nextLang === "it") {
        state.lang = nextLang;
        applyLanguage();
      }
    });
  });

  const consentCb = document.getElementById("consent-checkbox");
  const btnToIntake = document.getElementById("btn-to-intake");
  consentCb.addEventListener("change", () => {
    btnToIntake.disabled = !consentCb.checked;
  });

  btnToIntake.addEventListener("click", () => showScreen("intake"));
  document.getElementById("btn-back-welcome").addEventListener("click", () => showScreen("welcome"));

  const intakeForm = document.getElementById("intake-form");
  const intakeError = document.getElementById("intake-error");

  intakeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    intakeError.classList.add("hidden");
    const L = t();

    const canReadRadio = document.querySelector('input[name="can_read_code"]:checked');
    if (!canReadRadio) {
      intakeError.textContent = L.errTrack;
      intakeError.classList.remove("hidden");
      return;
    }

    const track =
      trackParam === "code" || trackParam === "text"
        ? trackParam
        : canReadRadio.value === "yes" ? "code" : "text";
    const formId = nextBalancedForm(track);

    state.participant = {
      participant_id: randomParticipantId(),
      track,
      form_id: formId,
      can_read_code: canReadRadio.value,
      age_group: document.getElementById("age_group").value,
      gender: document.getElementById("gender").value,
      background_field: document.getElementById("background_field").value,
      programming_experience: document.getElementById("programming_experience").value,
      diff_familiarity: document.getElementById("diff_familiarity").value,
      language: state.lang,
      is_pilot: isPilot ? 1 : 0,
    };
    state.tasks = buildPlan(track, formId, state.lang);
    state.recordedTrials = [];
    state.currentIndex = 0;

    const trackBadge = document.getElementById("track-badge");
    trackBadge.textContent = track === "code" ? L.trackCode : L.trackText;
    trackBadge.classList.remove("hidden");

    saveActiveProgress("practice");
    loadPractice();
    showScreen("practice");
  });

  function loadPractice() {
    const p = DATA.practice;
    const track = state.participant.track;
    const mat = track === "code" ? p.code : (state.lang === "it" ? p.text_it : p.text);
    const req = state.lang === "it" ? p.request_it : p.request;
    const exp = state.lang === "it" ? p.practice_explanation_it : p.practice_explanation;

    state.practiceData = { request: req, explanation: exp };
    state.practiceAnswered = false;

    const practiceLayout = state.tasks[0]?.diff_layout === "unified" ? "side_by_side" : "unified";
    document.getElementById("practice-request").textContent = req;

    renderDiff(document.getElementById("practice-diff-container"), {
      layout: practiceLayout,
      track,
      beforeLines: mat.before_lines,
      afterLines: mat.after_lines,
    });

    document.getElementById("practice-feedback").classList.add("hidden");
    document.getElementById("practice-next-wrap").classList.add("hidden");
    document.querySelectorAll("[data-practice-ans]").forEach((btn) => {
      btn.disabled = false;
    });
  }

  document.querySelectorAll("[data-practice-ans]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.practiceAnswered || !state.practiceData) return;
      state.practiceAnswered = true;
      const L = t();
      const fb = document.getElementById("practice-feedback");
      fb.innerHTML = `
        <strong>${escapeHtml(L.walkthroughPrefix)}</strong>
        ${escapeHtml(state.practiceData.explanation)}
        ${escapeHtml(L.walkthroughSuffix)}
      `;
      fb.classList.remove("hidden");
      document.getElementById("practice-next-wrap").classList.remove("hidden");
      document.querySelectorAll("[data-practice-ans]").forEach((b) => {
        b.disabled = true;
      });
    });
  });

  document.getElementById("btn-start-experiment").addEventListener("click", () => {
    saveActiveProgress("task");
    showCurrentTask();
  });

  function showCurrentTask() {
    const task = state.tasks[state.currentIndex];
    const total = state.tasks.length;
    const num = state.currentIndex + 1;

    document.getElementById("task-progress-text").textContent = `${num} / ${total}`;
    document.getElementById("task-progress-fill").style.width = `${(num / total) * 100}%`;
    document.getElementById("task-request").textContent = task.request;
    document.getElementById("task-error").classList.add("hidden");

    renderDiff(document.getElementById("task-diff-container"), {
      layout: task.diff_layout,
      track: state.participant.track,
      beforeLines: task.before_lines,
      afterLines: task.after_lines,
    });

    state.isSubmitting = false;
    setAnswerButtonsDisabled(false);
    showScreen("task");

    requestAnimationFrame(() => {
      state.taskShownAt = performance.now();
    });
  }

  function setAnswerButtonsDisabled(disabled) {
    document.getElementById("btn-ans-yes").disabled = disabled;
    document.getElementById("btn-ans-no").disabled = disabled;
  }

  async function submitTaskAnswer(answer) {
    if (state.activeScreen !== "task" || state.isSubmitting) return;

    const elapsedMs = Math.max(0, Math.round(performance.now() - state.taskShownAt));
    if (elapsedMs < 250) return;

    state.isSubmitting = true;
    setAnswerButtonsDisabled(true);

    const task = state.tasks[state.currentIndex];
    const p = state.participant;

    state.recordedTrials.push({
      participant_id: p.participant_id,
      track: p.track,
      form_id: p.form_id,
      scenario_id: task.scenario_id,
      half: task.half,
      task_order: task.task_order,
      diff_layout: task.diff_layout,
      expected_answer: task.expected_answer,
      participant_answer: answer,
      is_correct: answer === task.expected_answer ? 1 : 0,
      response_time_ms: elapsedMs,
      submitted_at: new Date().toISOString(),
      can_read_code: p.can_read_code,
      programming_experience: p.programming_experience,
      diff_familiarity: p.diff_familiarity,
      age_group: p.age_group,
      gender: p.gender,
      background_field: p.background_field,
      language: p.language,
      is_pilot: p.is_pilot,
    });

    state.currentIndex += 1;
    saveActiveProgress("task");
    if (state.currentIndex >= state.tasks.length) {
      await finishExperiment();
    } else {
      showCurrentTask();
    }
  }

  document.getElementById("btn-ans-yes").addEventListener("click", () => submitTaskAnswer("yes"));
  document.getElementById("btn-ans-no").addEventListener("click", () => submitTaskAnswer("no"));

  document.addEventListener("keydown", (e) => {
    if (e.repeat) return;
    if (state.activeScreen === "task") {
      const k = e.key.toLowerCase();
      if (k === "y") {
        e.preventDefault();
        submitTaskAnswer("yes");
      } else if (k === "n") {
        e.preventDefault();
        submitTaskAnswer("no");
      }
    }
  });

  async function finishExperiment() {
    clearActiveProgress();
    // 1. Always save locally in browser storage
    const sessions = getSavedSessions();
    sessions.push({
      participant_id: state.participant.participant_id,
      completed_at: new Date().toISOString(),
      trials: state.recordedTrials,
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    updateAdminBar();

    // 2. If a remote submitEndpoint is configured (e.g. Google Apps Script), upload automatically
    let uploadedRemotely = false;
    const endpoint = (CFG.submitEndpoint || "").trim();
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ trials: state.recordedTrials }),
        });
        if (res.ok) {
          const data = await res.json().catch(() => ({ ok: true }));
          if (data.ok !== false) uploadedRemotely = true;
        }
      } catch {
        uploadedRemotely = false;
      }
    }

    // 3. If no remote endpoint (or upload failed), expose clean CSV download fallback
    const dlBtn = document.getElementById("btn-download-csv");
    const emailBtn = document.getElementById("btn-email-csv");
    const fallbackNote = document.getElementById("ui-csv-fallback-note");

    if (!uploadedRemotely) {
      const csvText = trialsToCsv(state.recordedTrials);
      const blob = new Blob([csvText], { type: "text/csv;charset=utf-8" });
      dlBtn.href = URL.createObjectURL(blob);
      dlBtn.download = `${state.participant.participant_id}_results.csv`;
      dlBtn.classList.remove("hidden");
      fallbackNote.classList.remove("hidden");

      if (CFG.contactEmail) {
        const subj = encodeURIComponent(`Experiment Results (${state.participant.participant_id})`);
        const body = encodeURIComponent(
          `Attached / pasted results for ${state.participant.participant_id}:\n\n${csvText}`
        );
        emailBtn.href = `mailto:${CFG.contactEmail}?subject=${subj}&body=${body}`;
        emailBtn.classList.remove("hidden");
      }
    } else {
      dlBtn.classList.add("hidden");
      emailBtn.classList.add("hidden");
      fallbackNote.classList.add("hidden");
    }

    showScreen("done");
  }

  document.getElementById("btn-next-participant").addEventListener("click", () => {
    clearActiveProgress();
    state.participant = null;
    state.tasks = [];
    state.recordedTrials = [];
    state.currentIndex = 0;
    state.taskShownAt = 0;
    state.isSubmitting = false;
    state.practiceData = null;
    state.practiceAnswered = false;

    intakeForm.reset();
    applyTrackPreset();
    consentCb.checked = false;
    btnToIntake.disabled = true;
    document.getElementById("track-badge").classList.add("hidden");
    showScreen("welcome");
  });
})();
