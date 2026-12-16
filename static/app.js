(() => {
  const params = new URLSearchParams(window.location.search);
  const isPilot = params.get("pilot") === "1";
  const trackParam = params.get("track"); // optional: 'code' or 'text'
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
      optCode: '<strong>Simple Python code</strong><br /><span style="font-size: 0.84rem; color: var(--muted);">Short 5-line snippets (variables and <code>if</code> checks).</span>',
      lblAge: "Age group",
      lblGender: "Gender",
      lblField: "Main field of study / work",
      lblProg: "Programming experience",
      lblDiff: "How often do you use change-comparison views (e.g., Word Track Changes, Google Docs suggestions, GitHub diffs)?",
      back: "Back",
      cont: "Continue",
      loading: "Loading…",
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
      doneSub: "All 16 responses have been saved anonymously. Thank you for helping with this study!",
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
      optCode: '<strong>Semplice codice Python</strong><br /><span style="font-size: 0.84rem; color: var(--muted);">Brevi frammenti da 5 righe (variabili e condizioni <code>if</code>).</span>',
      lblAge: "Fascia d'età",
      lblGender: "Genere",
      lblField: "Ambito principale di studio / lavoro",
      lblProg: "Esperienza di programmazione",
      lblDiff: "Quanto spesso usi viste di confronto modifiche (es. Revisioni di Word, suggerimenti Google Docs, GitHub diff)?",
      back: "Indietro",
      cont: "Continua",
      loading: "Caricamento…",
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
    participantId: null,
    track: null,
    formId: null,
    tasks: [],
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
    if (state.track) {
      document.getElementById("track-badge").textContent =
        state.track === "code" ? L.trackCode : L.trackText;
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
    document.getElementById("btn-next-participant").textContent = L.nextParticipant;
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("hidden", key !== name);
    });
    state.activeScreen = name;
    const langSwitch = document.getElementById("lang-switch");
    langSwitch.classList.toggle("hidden", name === "practice" || name === "task");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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
          <div class="${bodyClass}">
            ${rows.join("")}
          </div>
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

  btnToIntake.addEventListener("click", () => {
    showScreen("intake");
  });

  document.getElementById("btn-back-welcome").addEventListener("click", () => {
    showScreen("welcome");
  });

  // Intake submission
  const intakeForm = document.getElementById("intake-form");
  const intakeError = document.getElementById("intake-error");
  const btnSubmitIntake = document.getElementById("btn-submit-intake");

  intakeForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    intakeError.classList.add("hidden");
    const L = t();

    const canReadRadio = document.querySelector('input[name="can_read_code"]:checked');
    if (!canReadRadio) {
      intakeError.textContent = L.errTrack;
      intakeError.classList.remove("hidden");
      return;
    }

    const payload = {
      age_group: document.getElementById("age_group").value,
      gender: document.getElementById("gender").value,
      background_field: document.getElementById("background_field").value,
      programming_experience: document.getElementById("programming_experience").value,
      diff_familiarity: document.getElementById("diff_familiarity").value,
      can_read_code: canReadRadio.value,
      language: state.lang,
      is_pilot: isPilot,
    };

    if (trackParam === "code" || trackParam === "text") {
      payload.track_override = trackParam;
    }

    btnSubmitIntake.disabled = true;
    btnSubmitIntake.textContent = L.loading;

    try {
      const res = await fetch("/api/participants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.error || "Could not start session.");
      }

      state.participantId = body.participant_id;
      state.track = body.track;
      state.formId = body.form_id;
      state.tasks = body.tasks;
      state.currentIndex = 0;

      const trackBadge = document.getElementById("track-badge");
      trackBadge.textContent = state.track === "code" ? L.trackCode : L.trackText;
      trackBadge.classList.remove("hidden");

      await loadPractice();
      showScreen("practice");
    } catch (err) {
      intakeError.textContent = err.message;
      intakeError.classList.remove("hidden");
    } finally {
      btnSubmitIntake.disabled = false;
      btnSubmitIntake.textContent = t().cont;
    }
  });

  async function loadPractice() {
    const res = await fetch(
      `/api/practice?track=${encodeURIComponent(state.track)}&lang=${encodeURIComponent(state.lang)}`
    );
    const practice = await res.json();
    state.practiceData = practice;
    state.practiceAnswered = false;

    const practiceLayout = state.tasks[0]?.diff_layout === "unified" ? "side_by_side" : "unified";
    document.getElementById("practice-request").textContent = practice.request;

    renderDiff(document.getElementById("practice-diff-container"), {
      layout: practiceLayout,
      track: state.track,
      beforeLines: practice.before_lines,
      afterLines: practice.after_lines,
    });

    document.getElementById("practice-feedback").classList.add("hidden");
    document.getElementById("practice-next-wrap").classList.add("hidden");
    document.querySelectorAll("[data-practice-ans]").forEach((btn) => {
      btn.disabled = false;
    });
  }

  // Neutral explanation on warm-up: NO "Correct!" or "Wrong!" judgment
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
      track: state.track,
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
    const taskError = document.getElementById("task-error");
    taskError.classList.add("hidden");

    try {
      const res = await fetch("/api/trials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          participant_id: state.participantId,
          scenario_id: task.scenario_id,
          participant_answer: answer,
          response_time_ms: elapsedMs,
        }),
      });
      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.error || "Failed to save response.");
      }

      state.currentIndex += 1;
      if (state.currentIndex >= state.tasks.length) {
        finishExperiment();
      } else {
        showCurrentTask();
      }
    } catch (err) {
      taskError.textContent = err.message;
      taskError.classList.remove("hidden");
      state.isSubmitting = false;
      setAnswerButtonsDisabled(false);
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

  function finishExperiment() {
    showScreen("done");
  }

  document.getElementById("btn-next-participant").addEventListener("click", () => {
    state.participantId = null;
    state.track = null;
    state.formId = null;
    state.tasks = [];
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
