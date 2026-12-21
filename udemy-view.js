(function () {
  "use strict";

  const DOMAIN_NAME_TO_ID = {
    "Fundamentals of AI and ML": 1,
    "Fundamentals of Generative AI": 2,
    "Applications of Foundation Models": 3,
    "Guidelines for Responsible AI": 4,
    "Security, Compliance, and Governance for AI Solutions": 5
  };

  /**
   * Build normalized Udemy question records from loaded ai prac sets.
   */
  function buildUdemyBank() {
    const sets = (window.PRACTICE_SETS || []).map((s) => ({
      id: s.id,
      label: s.label || s.id,
      count: s.count || 0
    }));
    const questions = (window.QUESTIONS || []).map((q) => {
      const domainName = q.domain && q.domain.trim() ? q.domain.trim() : "General / Mixed";
      return {
        uid: `${q.set}#${q.num}`,
        set: q.set,
        setLabel: q.setLabel || q.set,
        num: q.num,
        domain: domainName,
        domainId: DOMAIN_NAME_TO_ID[domainName] || 0,
        question: q.q || "",
        options: Array.isArray(q.o) ? q.o : [],
        answer: Array.isArray(q.a) ? q.a : [],
        explanation: q.e || "",
        seen: q.seen || 1,
        src: Array.isArray(q.src) ? q.src : [q.setLabel || q.set]
      };
    });
    const byId = new Map(questions.map((q) => [q.uid, q]));
    return { sets, questions, byId };
  }

  /**
   * Ensure state.udemy exists and stays synchronized with available Udemy question IDs.
   */
  function ensureUdemyState(state, allUids, byId) {
    const base = {
      view: "hub",
      study: {
        answers: {},
        checked: {},
        bookmarks: [],
        order: [...allUids],
        currentIdx: 0,
        setFilter: "all",
        domainFilter: "all",
        focusFilter: "all",
        search: ""
      },
      exams: {},
      activeExamSet: null
    };
    const cur = state.udemy || {};
    const study = { ...base.study, ...(cur.study || {}) };
    const existingSet = new Set(study.order || []);
    const missing = allUids.filter((id) => !existingSet.has(id));
    study.order = [...(study.order || []).filter((id) => byId.has(id)), ...missing];
    state.udemy = {
      view: cur.view || "hub",
      study,
      exams: cur.exams && typeof cur.exams === "object" ? cur.exams : {},
      activeExamSet: cur.activeExamSet || null
    };
    if (state.udemy.view === "exam" && (!state.udemy.activeExamSet || !state.udemy.exams[state.udemy.activeExamSet])) {
      state.udemy.view = "hub";
      state.udemy.activeExamSet = null;
    }
  }

  /**
   * Format multi-paragraph Udemy explanation text with safe links and section headings.
   */
  function formatUdemyExplanation(rawText, escapeHtml) {
    const text = String(rawText || "").trim();
    if (!text) return '<p class="udemy-exp-para muted">No explanation provided.</p>';

    const renderBlockHtml = (block) => block
      .split(/(https?:\/\/[^\s<>]+)/g)
      .map((part, idx) => {
        if (idx % 2 === 1) {
          const clean = part.replace(/[.,;)]+$/, "");
          const trail = part.slice(clean.length);
          const safeUrl = escapeHtml(clean);
          return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeUrl}</a>${escapeHtml(trail)}`;
        }
        return escapeHtml(part);
      })
      .join("")
      .replace(/\n/g, "<br/>");

    return text
      .split(/\n{2,}/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block) => {
        if (/^(Correct options?|Incorrect options?|References?):$/i.test(block)) {
          return `<div class="udemy-exp-heading">${escapeHtml(block)}</div>`;
        }
        return `<p class="udemy-exp-para">${renderBlockHtml(block)}</p>`;
      })
      .join("");
  }

  function multiLabel(count) {
    if (count === 2) return "Select TWO";
    if (count === 3) return "Select THREE";
    return `Select ${count}`;
  }

  /**
   * Initialize the Udemy Practice Exams tab (hub, study bank, and 90-min set simulator).
   */
  window.initUdemyModule = function initUdemyModule(ctx) {
    const {
      state,
      saveState,
      escapeHtml,
      arraysEqual,
      shuffleArray,
      formatDuration,
      toggleOptionChoice,
      updateGlobalStats,
      EXAM_DURATION_SECONDS,
      LETTERS
    } = ctx;

    const { sets: UDEMY_SETS, questions: UDEMY_QUESTIONS, byId: UDEMY_BY_ID } = buildUdemyBank();
    const ALL_UIDS = UDEMY_QUESTIONS.map((q) => q.uid);
    ensureUdemyState(state, ALL_UIDS, UDEMY_BY_ID);

    const SET_BY_ID = new Map(UDEMY_SETS.map((s) => [s.id, s]));
    const DOMAIN_OPTIONS = [
      "Fundamentals of AI and ML",
      "Fundamentals of Generative AI",
      "Applications of Foundation Models",
      "Guidelines for Responsible AI",
      "Security, Compliance, and Governance for AI Solutions",
      "General / Mixed"
    ];

    const hubView = document.getElementById("udemyHubView");
    const studyView = document.getElementById("udemyStudyView");
    const examActiveView = document.getElementById("udemyExamActiveView");
    const examResultView = document.getElementById("udemyExamResultView");
    const setFilterEl = document.getElementById("udemySetFilter");
    const domainFilterEl = document.getElementById("udemyDomainFilter");
    const focusFilterEl = document.getElementById("udemyFocusFilter");
    const searchInputEl = document.getElementById("udemySearchInput");

    let examTimerHandle = null;

    function stopExamTimer() {
      if (examTimerHandle) {
        clearInterval(examTimerHandle);
        examTimerHandle = null;
      }
    }

    function startExamTimer() {
      stopExamTimer();
      examTimerHandle = setInterval(() => {
        const setId = state.udemy.activeExamSet;
        const ex = setId ? state.udemy.exams[setId] : null;
        if (!ex || ex.submitted || ex.paused || state.udemy.view !== "exam") return;
        ex.secondsRemaining = Math.max(0, ex.secondsRemaining - 1);
        document.getElementById("udemyExamTimerDisplay").textContent = formatDuration(ex.secondsRemaining);
        if (ex.secondsRemaining % 5 === 0) saveState();
        if (ex.secondsRemaining <= 0) submitActiveExam();
      }, 1000);
    }

    function setUdemyView(nextView) {
      state.udemy.view = nextView;
      if (nextView !== "exam") stopExamTimer();
      saveState();
      renderCurrentView();
    }

    function renderCurrentView() {
      const v = state.udemy.view;
      const setId = state.udemy.activeExamSet;
      const ex = setId ? state.udemy.exams[setId] : null;

      hubView.classList.toggle("hidden", v !== "hub");
      studyView.classList.toggle("hidden", v !== "study");
      examActiveView.classList.toggle("hidden", !(v === "exam" && ex && !ex.submitted));
      examResultView.classList.toggle("hidden", !(v === "exam" && ex && ex.submitted));

      if (v === "hub") renderHub();
      else if (v === "study") renderStudy();
      else if (v === "exam" && ex) {
        if (ex.submitted) renderExamResults();
        else renderExamActive();
      }
      updateGlobalStats();
    }

    function getStudyStats() {
      const checkedUids = Object.keys(state.udemy.study.checked).filter((k) => state.udemy.study.checked[k]);
      const correctCount = checkedUids.filter((uid) => {
        const q = UDEMY_BY_ID.get(uid);
        return q && arraysEqual(state.udemy.study.answers[uid] || [], q.answer);
      }).length;
      return { studied: checkedUids.length, correct: correctCount, total: UDEMY_QUESTIONS.length };
    }

    // ---------- Hub View ----------
    function renderHub() {
      const stats = getStudyStats();
      const acc = stats.studied ? `${Math.round((stats.correct / stats.studied) * 100)}%` : "--";
      const repeatedCount = UDEMY_QUESTIONS.filter((q) => q.seen > 1).length;
      const completedExams = Object.values(state.udemy.exams).filter((e) => e && e.lastScaled != null).length;

      document.getElementById("udemySnapshotGrid").innerHTML = [
        { label: "Total Udemy Bank", value: `${UDEMY_QUESTIONS.length} Qs (${UDEMY_SETS.length} × 65)` },
        { label: "Study Progress", value: `${stats.studied} / ${stats.total} checked` },
        { label: "Study Accuracy", value: acc },
        { label: "Repeated Across Sets", value: `${repeatedCount} Qs flagged` },
        { label: "Timed Sets Scored", value: `${completedExams} / ${UDEMY_SETS.length} sets` }
      ]
        .map((t) => `<div class="snapshot-tile"><span>${escapeHtml(t.label)}</span><strong>${escapeHtml(t.value)}</strong></div>`)
        .join("");

      const gridEl = document.getElementById("udemySetsGrid");
      gridEl.innerHTML = UDEMY_SETS.map((s, idx) => {
        const setQs = UDEMY_QUESTIONS.filter((q) => q.set === s.id);
        const setChecked = setQs.filter((q) => state.udemy.study.checked[q.uid]);
        const setCorrect = setChecked.filter((q) => arraysEqual(state.udemy.study.answers[q.uid] || [], q.answer));
        const pct = setQs.length ? Math.round((setChecked.length / setQs.length) * 100) : 0;

        const ex = state.udemy.exams[s.id];
        const inProgress = ex && !ex.submitted;
        let pillCls = "udemy-status-pill";
        let pillText = "Ready";
        if (inProgress) {
          const answered = ex.order.filter((uid) => (ex.answers[uid] || []).length > 0).length;
          pillCls += " active";
          pillText = `In Exam (${answered}/${ex.order.length})`;
        } else if (ex && ex.lastScaled != null) {
          pillCls += ex.lastScaled >= 700 ? " pass" : " fail";
          pillText = `${ex.lastScaled}/1000 ${ex.lastScaled >= 700 ? "PASS" : "REVIEW"}`;
        } else if (setChecked.length > 0) {
          pillCls += " active";
          pillText = `${setChecked.length}/${setQs.length} studied`;
        }

        const accText = setChecked.length
          ? `${Math.round((setCorrect.length / setChecked.length) * 100)}% accuracy`
          : "0% studied";

        return `
          <div class="udemy-set-card">
            <div>
              <div class="udemy-set-head">
                <div>
                  <h4>Practice Test ${idx + 1}</h4>
                  <div class="udemy-set-sub">${escapeHtml(s.label)} &bull; ${setQs.length} Qs</div>
                </div>
                <span class="${pillCls}">${escapeHtml(pillText)}</span>
              </div>
            </div>
            <div class="udemy-set-progress">
              <div class="udemy-set-progress-row">
                <span>${setChecked.length} / ${setQs.length} studied</span>
                <span>${accText}</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
            </div>
            <div class="udemy-set-actions">
              <button class="btn btn-primary btn-xs" data-study-set="${escapeHtml(s.id)}">Study Set</button>
              <button class="btn btn-secondary btn-xs" data-exam-set="${escapeHtml(s.id)}">
                ${inProgress ? "Resume 90m Exam" : "90-Min Timed Exam"}
              </button>
              ${inProgress ? `<button class="btn btn-ghost btn-xs" data-restart-set="${escapeHtml(s.id)}">Restart</button>` : ""}
            </div>
          </div>
        `;
      }).join("");

      gridEl.querySelectorAll("[data-study-set]").forEach((btn) => {
        btn.addEventListener("click", () => openStudyWithFilters({ setFilter: btn.dataset.studySet }));
      });
      gridEl.querySelectorAll("[data-exam-set]").forEach((btn) => {
        btn.addEventListener("click", () => launchTimedExam(btn.dataset.examSet, false));
      });
      gridEl.querySelectorAll("[data-restart-set]").forEach((btn) => {
        btn.addEventListener("click", () => launchTimedExam(btn.dataset.restartSet, true));
      });
    }

    // ---------- Study View ----------
    function populateStudyFilters() {
      setFilterEl.querySelector("option[value='all']").textContent = `All Practice Sets (${UDEMY_QUESTIONS.length})`;
      UDEMY_SETS.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = `${s.label} (${s.count})`;
        setFilterEl.appendChild(opt);
      });

      DOMAIN_OPTIONS.forEach((dom) => {
        const cnt = UDEMY_QUESTIONS.filter((q) => q.domain === dom).length;
        if (!cnt) return;
        const opt = document.createElement("option");
        opt.value = dom;
        opt.textContent = `${dom} (${cnt})`;
        domainFilterEl.appendChild(opt);
      });
    }

    function syncStudyFilterInputs() {
      const st = state.udemy.study;
      setFilterEl.value = st.setFilter || "all";
      domainFilterEl.value = st.domainFilter || "all";
      focusFilterEl.value = st.focusFilter || "all";
      searchInputEl.value = st.search || "";
    }

    function openStudyWithFilters({ setFilter = "all", domainFilter = "all", focusFilter = "all", search = "" }) {
      const st = state.udemy.study;
      st.setFilter = setFilter;
      st.domainFilter = domainFilter;
      st.focusFilter = focusFilter;
      st.search = search;
      st.currentIdx = 0;
      syncStudyFilterInputs();
      setUdemyView("study");
    }

    function getFilteredStudyQuestions() {
      const st = state.udemy.study;
      const ordered = st.order.map((uid) => UDEMY_BY_ID.get(uid)).filter(Boolean);
      const searchVal = (st.search || "").trim().toLowerCase();

      return ordered.filter((q) => {
        if (st.setFilter !== "all" && q.set !== st.setFilter) return false;
        if (st.domainFilter !== "all" && q.domain !== st.domainFilter) return false;
        if (st.focusFilter === "multi" && q.answer.length <= 1) return false;
        if (st.focusFilter === "repeated" && q.seen <= 1) return false;
        if (st.focusFilter === "unanswered" && st.checked[q.uid]) return false;
        if (st.focusFilter === "bookmarked" && !st.bookmarks.includes(q.uid)) return false;
        if (st.focusFilter === "missed") {
          const checked = Boolean(st.checked[q.uid]);
          const ans = st.answers[q.uid] || [];
          if (!checked || arraysEqual(ans, q.answer)) return false;
        }
        if (searchVal) {
          const hay = [q.question, q.domain, q.setLabel, ...q.options, q.explanation].join(" ").toLowerCase();
          if (!hay.includes(searchVal)) return false;
        }
        return true;
      });
    }

    function renderStudy() {
      const st = state.udemy.study;
      const list = getFilteredStudyQuestions();
      const setMeta = SET_BY_ID.get(st.setFilter);

      document.getElementById("udemyStudyHeaderTitle").textContent = setMeta
        ? `${setMeta.label} — Study Mode`
        : "All Udemy Questions (390) — Study Mode";

      const timedBtn = document.getElementById("udemySwitchToTimedBtn");
      timedBtn.classList.toggle("hidden", !setMeta);
      if (setMeta) {
        const ex = state.udemy.exams[setMeta.id];
        timedBtn.textContent = ex && !ex.submitted ? `Resume ${setMeta.id} 90m Exam` : `Launch ${setMeta.id} 90m Exam`;
      }

      document.getElementById("udemyMatchCount").textContent = `Showing ${list.length} of ${UDEMY_QUESTIONS.length} questions`;

      const emptyEl = document.getElementById("udemyEmptyState");
      const containerEl = document.getElementById("udemyQuestionContainer");
      if (list.length === 0) {
        emptyEl.classList.remove("hidden");
        containerEl.classList.add("hidden");
        return;
      }
      emptyEl.classList.add("hidden");
      containerEl.classList.remove("hidden");

      if (st.currentIdx >= list.length) st.currentIdx = 0;
      if (st.currentIdx < 0) st.currentIdx = list.length - 1;
      const q = list[st.currentIdx];

      document.getElementById("udemySetBadge").textContent = q.setLabel;
      document.getElementById("udemyDomainBadge").textContent = q.domain;
      const repBadge = document.getElementById("udemyRepeatBadge");
      repBadge.classList.toggle("hidden", q.seen <= 1);
      if (q.seen > 1) repBadge.textContent = `Repeated ${q.seen}x (${q.src.join(", ")})`;

      const multiBadge = document.getElementById("udemyMultiBadge");
      multiBadge.classList.toggle("hidden", q.answer.length <= 1);
      if (q.answer.length > 1) multiBadge.textContent = multiLabel(q.answer.length);

      document.getElementById("udemyCounter").textContent = `Question ${st.currentIdx + 1} of ${list.length} (${q.uid})`;

      const isBookmarked = st.bookmarks.includes(q.uid);
      const bmBtn = document.getElementById("udemyBookmarkBtn");
      bmBtn.textContent = isBookmarked ? "Bookmarked ★" : "Bookmark";
      bmBtn.classList.toggle("btn-primary", isBookmarked);
      bmBtn.classList.toggle("btn-ghost", !isBookmarked);

      document.getElementById("udemyPrompt").textContent = q.question;

      const selected = st.answers[q.uid] || [];
      const isChecked = Boolean(st.checked[q.uid]);
      const optionsEl = document.getElementById("udemyOptions");
      optionsEl.innerHTML = q.options
        .map((opt, idx) => {
          const isSel = selected.includes(idx);
          const isAns = q.answer.includes(idx);
          let cls = "option-btn";
          if (isChecked) {
            if (isAns) cls += " is-correct";
            else if (isSel) cls += " is-wrong";
          } else if (isSel) {
            cls += " selected";
          }
          return `
            <button class="${cls}" data-opt-idx="${idx}" ${isChecked ? "disabled" : ""}>
              <span class="option-key">${LETTERS[idx] || idx + 1}</span>
              <span>${escapeHtml(opt)}</span>
            </button>
          `;
        })
        .join("");

      optionsEl.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => toggleStudyOption(q, Number(btn.dataset.optIdx)));
      });

      const checkBtn = document.getElementById("udemyCheckBtn");
      checkBtn.disabled = isChecked || selected.length !== q.answer.length;
      checkBtn.textContent = isChecked
        ? "Checked"
        : (q.answer.length > 1 ? `Check Answer (${selected.length}/${q.answer.length})` : "Check Answer");

      const revealBtn = document.getElementById("udemyRevealBtn");
      revealBtn.classList.toggle("hidden", isChecked);

      document.getElementById("udemyPrevBtn").disabled = list.length <= 1;
      document.getElementById("udemyNextBtn").disabled = list.length <= 1;

      const expEl = document.getElementById("udemyExplanation");
      if (isChecked) {
        expEl.classList.remove("hidden");
        const passed = arraysEqual(selected, q.answer);
        const ansLetters = q.answer.map((i) => LETTERS[i] || i + 1).join(", ");
        const banner = document.getElementById("udemyResultBanner");
        banner.className = `explanation-header ${passed ? "pass" : "fail"}`;
        banner.textContent = passed
          ? `Correct! Answer: ${ansLetters}`
          : (selected.length ? `Incorrect. Correct Answer: ${ansLetters}` : `Answer Revealed: ${ansLetters}`);
        document.getElementById("udemyFormattedReasons").innerHTML = formatUdemyExplanation(q.explanation, escapeHtml);
      } else {
        expEl.classList.add("hidden");
      }

      const checkedInList = list.filter((item) => st.checked[item.uid]);
      const correctInList = checkedInList.filter((item) => arraysEqual(st.answers[item.uid] || [], item.answer));
      document.getElementById("udemyAccuracyLabel").textContent = checkedInList.length
        ? `${Math.round((correctInList.length / checkedInList.length) * 100)}% (${correctInList.length}/${checkedInList.length})`
        : "0 studied";

      const palEl = document.getElementById("udemyPaletteGrid");
      palEl.innerHTML = list
        .map((item, i) => {
          const classes = ["pal-btn"];
          if (i === st.currentIdx) classes.push("current");
          if (st.checked[item.uid]) {
            classes.push(arraysEqual(st.answers[item.uid] || [], item.answer) ? "correct" : "wrong");
          } else if ((st.answers[item.uid] || []).length > 0) {
            classes.push("answered");
          }
          if (st.bookmarks.includes(item.uid)) classes.push("bookmarked");
          return `<button class="${classes.join(" ")}" data-idx="${i}" title="${escapeHtml(item.uid)}">${i + 1}</button>`;
        })
        .join("");

      palEl.querySelectorAll(".pal-btn").forEach((b) => {
        b.addEventListener("click", () => {
          st.currentIdx = Number(b.dataset.idx);
          saveState();
          renderStudy();
        });
      });

      updateGlobalStats();
    }

    function toggleStudyOption(q, optIdx) {
      if (state.udemy.study.checked[q.uid]) return;
      const prev = state.udemy.study.answers[q.uid] || [];
      state.udemy.study.answers[q.uid] = toggleOptionChoice(prev, optIdx, q.answer.length);
      saveState();
      renderStudy();
    }

    // ---------- Timed 90-Min Exam Per Set ----------
    function launchTimedExam(setId, forceRestart) {
      const existing = state.udemy.exams[setId];
      if (!forceRestart && existing && !existing.submitted) {
        state.udemy.activeExamSet = setId;
        existing.paused = false;
        setUdemyView("exam");
        startExamTimer();
        return;
      }
      const prevBest = existing && existing.lastScaled != null ? {
        lastScaled: existing.lastScaled,
        lastCorrect: existing.lastCorrect,
        lastTotal: existing.lastTotal
      } : {};
      const order = UDEMY_QUESTIONS.filter((q) => q.set === setId).map((q) => q.uid);
      state.udemy.exams[setId] = {
        ...prevBest,
        setId,
        order,
        answers: {},
        flagged: [],
        currentIdx: 0,
        secondsRemaining: EXAM_DURATION_SECONDS,
        paused: false,
        submitted: false
      };
      state.udemy.activeExamSet = setId;
      setUdemyView("exam");
      startExamTimer();
    }

    function getActiveExam() {
      const setId = state.udemy.activeExamSet;
      return setId ? state.udemy.exams[setId] : null;
    }

    function renderExamActive() {
      const ex = getActiveExam();
      if (!ex) return;
      const setMeta = SET_BY_ID.get(ex.setId);
      const qList = ex.order.map((uid) => UDEMY_BY_ID.get(uid)).filter(Boolean);
      const q = qList[ex.currentIdx];

      document.getElementById("udemyExamSetLabel").textContent = setMeta ? setMeta.label : ex.setId;
      document.getElementById("udemyExamTimerDisplay").textContent = formatDuration(ex.secondsRemaining);
      document.getElementById("udemyExamPauseBtn").textContent = ex.paused ? "Resume" : "Pause";

      const answeredTotal = qList.filter((item) => (ex.answers[item.uid] || []).length > 0).length;
      document.getElementById("udemyExamAnsweredCount").textContent = `${answeredTotal} / ${qList.length} answered`;
      document.getElementById("udemyExamFlaggedCount").textContent = `${ex.flagged.length} flagged`;
      document.getElementById("udemyExamPaletteCount").textContent = `1–${qList.length}`;

      document.getElementById("udemyExamDomainBadge").textContent = q.domain;
      const multiBadge = document.getElementById("udemyExamMultiBadge");
      multiBadge.classList.toggle("hidden", q.answer.length <= 1);
      if (q.answer.length > 1) multiBadge.textContent = multiLabel(q.answer.length);
      document.getElementById("udemyExamRepeatBadge").classList.toggle("hidden", q.seen <= 1);
      document.getElementById("udemyExamCounter").textContent = `Question ${ex.currentIdx + 1} of ${qList.length}`;

      const isFlagged = ex.flagged.includes(q.uid);
      const flagBtn = document.getElementById("udemyExamFlagBtn");
      flagBtn.textContent = isFlagged ? "Flagged ⚑" : "Flag for Review";
      flagBtn.classList.toggle("btn-primary", isFlagged);
      flagBtn.classList.toggle("btn-ghost", !isFlagged);

      document.getElementById("udemyExamPrompt").textContent = q.question;
      const selected = ex.answers[q.uid] || [];
      const optionsEl = document.getElementById("udemyExamOptions");
      optionsEl.innerHTML = q.options
        .map((opt, idx) => `
          <button class="option-btn ${selected.includes(idx) ? "selected" : ""}" data-opt-idx="${idx}">
            <span class="option-key">${LETTERS[idx] || idx + 1}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `)
        .join("");

      optionsEl.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.optIdx);
          ex.answers[q.uid] = toggleOptionChoice(ex.answers[q.uid] || [], idx, q.answer.length);
          saveState();
          renderExamActive();
        });
      });

      document.getElementById("udemyExamPrevBtn").disabled = ex.currentIdx === 0;
      document.getElementById("udemyExamNextBtn").disabled = ex.currentIdx === qList.length - 1;

      const palEl = document.getElementById("udemyExamPaletteGrid");
      palEl.innerHTML = qList
        .map((item, i) => {
          const classes = ["pal-btn"];
          if (i === ex.currentIdx) classes.push("current");
          if ((ex.answers[item.uid] || []).length > 0) classes.push("answered");
          if (ex.flagged.includes(item.uid)) classes.push("flagged");
          return `<button class="${classes.join(" ")}" data-idx="${i}">${i + 1}</button>`;
        })
        .join("");

      palEl.querySelectorAll(".pal-btn").forEach((b) => {
        b.addEventListener("click", () => {
          ex.currentIdx = Number(b.dataset.idx);
          saveState();
          renderExamActive();
        });
      });
    }

    function submitActiveExam() {
      const ex = getActiveExam();
      if (!ex) return;
      stopExamTimer();
      const qList = ex.order.map((uid) => UDEMY_BY_ID.get(uid)).filter(Boolean);
      const correct = qList.filter((q) => arraysEqual(ex.answers[q.uid] || [], q.answer)).length;
      const scaled = Math.round(100 + (correct / qList.length) * 900);
      ex.submitted = true;
      ex.paused = true;
      ex.lastScaled = scaled;
      ex.lastCorrect = correct;
      ex.lastTotal = qList.length;
      document.getElementById("udemyExamSubmitConfirm").classList.add("hidden");
      saveState();
      renderCurrentView();
    }

    function renderExamResults() {
      const ex = getActiveExam();
      if (!ex) return;
      const setMeta = SET_BY_ID.get(ex.setId);
      const qList = ex.order.map((uid) => UDEMY_BY_ID.get(uid)).filter(Boolean);
      const correctTotal = qList.filter((q) => arraysEqual(ex.answers[q.uid] || [], q.answer)).length;
      const pct = Math.round((correctTotal / qList.length) * 100);
      const scaled = Math.round(100 + (correctTotal / qList.length) * 900);
      const passed = scaled >= 700;

      const badgeEl = document.getElementById("udemyExamPassBadge");
      badgeEl.textContent = `${setMeta ? setMeta.label : ex.setId} • ${passed ? "PASS BENCHMARK MET (700+)" : "NEEDS REVIEW (< 700)"}`;
      badgeEl.style.color = passed ? "var(--green)" : "var(--red)";
      document.getElementById("udemyExamScoreHeadline").textContent = `Estimated Scaled Score: ${scaled} / 1000 (${correctTotal}/${qList.length} • ${pct}%)`;
      const usedSec = EXAM_DURATION_SECONDS - ex.secondsRemaining;
      document.getElementById("udemyExamScoreSub").textContent = `Time used: ${formatDuration(usedSec)} of 90:00. Review missed questions and AWS references below.`;

      const domBreakdown = DOMAIN_OPTIONS
        .map((dom) => {
          const dQs = qList.filter((q) => q.domain === dom);
          if (!dQs.length) return "";
          const dCorrect = dQs.filter((q) => arraysEqual(ex.answers[q.uid] || [], q.answer)).length;
          const dPct = Math.round((dCorrect / dQs.length) * 100);
          return `
            <div class="domain-bar-row">
              <div class="domain-bar-top">
                <span>${escapeHtml(dom)}</span>
                <span>${dCorrect}/${dQs.length} (${dPct}%)</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${dPct}%"></div></div>
            </div>
          `;
        })
        .join("");
      document.getElementById("udemyExamDomainBreakdown").innerHTML = domBreakdown;

      renderExamReviewList();
    }

    function renderExamReviewList() {
      const ex = getActiveExam();
      if (!ex || !ex.submitted) return;
      const filter = document.getElementById("udemyExamReviewFilter").value;
      const qList = ex.order.map((uid) => UDEMY_BY_ID.get(uid)).filter(Boolean);

      const filtered = qList
        .map((q, idx) => ({ q, examNum: idx + 1, isCorrect: arraysEqual(ex.answers[q.uid] || [], q.answer) }))
        .filter((row) => {
          if (filter === "missed") return !row.isCorrect;
          if (filter === "flagged") return ex.flagged.includes(row.q.uid);
          return true;
        });

      document.getElementById("udemyExamReviewCount").textContent = `Showing ${filtered.length} question(s)`;
      const container = document.getElementById("udemyExamReviewList");
      if (filtered.length === 0) {
        container.innerHTML = `<div class="card empty-state"><h3>Nothing in this filter!</h3><p class="muted">Switch the review filter above to inspect all questions.</p></div>`;
        return;
      }

      container.innerHTML = filtered
        .map(({ q, examNum, isCorrect }) => {
          const userAns = ex.answers[q.uid] || [];
          const userStr = userAns.length ? userAns.map((i) => LETTERS[i] || i + 1).join(", ") : "Unanswered";
          const rightStr = q.answer.map((i) => LETTERS[i] || i + 1).join(", ");
          return `
            <div class="card">
              <div class="q-meta-bar">
                <div class="q-badges">
                  <span class="badge badge-domain">${escapeHtml(q.domain)}</span>
                  <span class="badge" style="background:${isCorrect ? "var(--green-soft)" : "var(--red-soft)"};color:${isCorrect ? "var(--green)" : "var(--red)"}">
                    ${isCorrect ? "Correct" : "Missed"} • Q#${examNum}
                  </span>
                </div>
                <span class="muted">Your answer: <strong>${userStr}</strong> | Correct: <strong>${rightStr}</strong></span>
              </div>
              <p class="q-prompt udemy-q-prompt">${escapeHtml(q.question)}</p>
              <div class="options-list">
                ${q.options
                  .map((opt, idx) => {
                    const isAns = q.answer.includes(idx);
                    const isSel = userAns.includes(idx);
                    let cls = "option-btn";
                    if (isAns) cls += " is-correct";
                    else if (isSel) cls += " is-wrong";
                    return `
                      <div class="${cls}" style="cursor:default;">
                        <span class="option-key">${LETTERS[idx] || idx + 1}</span>
                        <span>${escapeHtml(opt)}</span>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
              <div class="udemy-exp-body">${formatUdemyExplanation(q.explanation, escapeHtml)}</div>
            </div>
          `;
        })
        .join("");
    }

    // ---------- Event Wiring ----------
    document.getElementById("udemyBrowseAllBtn").addEventListener("click", () => openStudyWithFilters({}));
    document.getElementById("udemyMultiOnlyBtn").addEventListener("click", () => openStudyWithFilters({ focusFilter: "multi" }));
    document.getElementById("udemyRepeatedBtn").addEventListener("click", () => openStudyWithFilters({ focusFilter: "repeated" }));
    document.getElementById("udemyMissedBtn").addEventListener("click", () => openStudyWithFilters({ focusFilter: "missed" }));
    document.getElementById("udemyBookmarkedBtn").addEventListener("click", () => openStudyWithFilters({ focusFilter: "bookmarked" }));

    document.getElementById("udemyResetAllBtn").addEventListener("click", () => {
      document.getElementById("udemyResetAllConfirm").classList.remove("hidden");
    });
    document.getElementById("cancelUdemyResetAllBtn").addEventListener("click", () => {
      document.getElementById("udemyResetAllConfirm").classList.add("hidden");
    });
    document.getElementById("confirmUdemyResetAllBtn").addEventListener("click", () => {
      state.udemy.study.answers = {};
      state.udemy.study.checked = {};
      state.udemy.study.bookmarks = [];
      state.udemy.study.currentIdx = 0;
      state.udemy.exams = {};
      state.udemy.activeExamSet = null;
      document.getElementById("udemyResetAllConfirm").classList.add("hidden");
      saveState();
      renderCurrentView();
    });

    document.getElementById("udemyBackToHubFromStudyBtn").addEventListener("click", () => setUdemyView("hub"));
    document.getElementById("udemySwitchToTimedBtn").addEventListener("click", () => {
      const setId = state.udemy.study.setFilter;
      if (SET_BY_ID.has(setId)) launchTimedExam(setId, false);
    });

    setFilterEl.addEventListener("change", () => {
      state.udemy.study.setFilter = setFilterEl.value;
      state.udemy.study.currentIdx = 0;
      saveState();
      renderStudy();
    });
    domainFilterEl.addEventListener("change", () => {
      state.udemy.study.domainFilter = domainFilterEl.value;
      state.udemy.study.currentIdx = 0;
      saveState();
      renderStudy();
    });
    focusFilterEl.addEventListener("change", () => {
      state.udemy.study.focusFilter = focusFilterEl.value;
      state.udemy.study.currentIdx = 0;
      saveState();
      renderStudy();
    });
    searchInputEl.addEventListener("input", () => {
      state.udemy.study.search = searchInputEl.value;
      state.udemy.study.currentIdx = 0;
      saveState();
      renderStudy();
    });
    document.getElementById("udemyClearFiltersBtn").addEventListener("click", () => {
      openStudyWithFilters({});
    });
    document.getElementById("udemyShuffleBtn").addEventListener("click", () => {
      state.udemy.study.order = shuffleArray(ALL_UIDS);
      state.udemy.study.currentIdx = 0;
      saveState();
      renderStudy();
    });

    document.getElementById("udemyResetStudyBtn").addEventListener("click", () => {
      document.getElementById("udemyResetStudyConfirm").classList.remove("hidden");
    });
    document.getElementById("cancelUdemyResetStudyBtn").addEventListener("click", () => {
      document.getElementById("udemyResetStudyConfirm").classList.add("hidden");
    });
    document.getElementById("confirmUdemyResetStudyBtn").addEventListener("click", () => {
      state.udemy.study.answers = {};
      state.udemy.study.checked = {};
      state.udemy.study.bookmarks = [];
      state.udemy.study.currentIdx = 0;
      document.getElementById("udemyResetStudyConfirm").classList.add("hidden");
      saveState();
      renderStudy();
    });

    document.getElementById("udemyBookmarkBtn").addEventListener("click", () => {
      const list = getFilteredStudyQuestions();
      const q = list[state.udemy.study.currentIdx];
      if (!q) return;
      const bm = state.udemy.study.bookmarks;
      state.udemy.study.bookmarks = bm.includes(q.uid) ? bm.filter((id) => id !== q.uid) : [...bm, q.uid];
      saveState();
      renderStudy();
    });
    document.getElementById("udemyCheckBtn").addEventListener("click", () => {
      const list = getFilteredStudyQuestions();
      const q = list[state.udemy.study.currentIdx];
      if (!q) return;
      state.udemy.study.checked[q.uid] = true;
      saveState();
      renderStudy();
    });
    document.getElementById("udemyRevealBtn").addEventListener("click", () => {
      const list = getFilteredStudyQuestions();
      const q = list[state.udemy.study.currentIdx];
      if (!q) return;
      state.udemy.study.checked[q.uid] = true;
      saveState();
      renderStudy();
    });
    document.getElementById("udemyPrevBtn").addEventListener("click", () => {
      const list = getFilteredStudyQuestions();
      if (list.length <= 1) return;
      state.udemy.study.currentIdx = (state.udemy.study.currentIdx - 1 + list.length) % list.length;
      saveState();
      renderStudy();
    });
    document.getElementById("udemyNextBtn").addEventListener("click", () => {
      const list = getFilteredStudyQuestions();
      if (list.length <= 1) return;
      state.udemy.study.currentIdx = (state.udemy.study.currentIdx + 1) % list.length;
      saveState();
      renderStudy();
    });

    document.getElementById("udemyExamPauseBtn").addEventListener("click", () => {
      const ex = getActiveExam();
      if (!ex) return;
      ex.paused = !ex.paused;
      saveState();
      renderExamActive();
      if (!ex.paused) startExamTimer();
    });
    document.getElementById("udemyExamPauseExitBtn").addEventListener("click", () => {
      const ex = getActiveExam();
      if (ex && !ex.submitted) ex.paused = true;
      setUdemyView("hub");
    });
    document.getElementById("udemyExamFlagBtn").addEventListener("click", () => {
      const ex = getActiveExam();
      if (!ex) return;
      const uid = ex.order[ex.currentIdx];
      ex.flagged = ex.flagged.includes(uid) ? ex.flagged.filter((id) => id !== uid) : [...ex.flagged, uid];
      saveState();
      renderExamActive();
    });
    document.getElementById("udemyExamPrevBtn").addEventListener("click", () => {
      const ex = getActiveExam();
      if (ex && ex.currentIdx > 0) {
        ex.currentIdx -= 1;
        saveState();
        renderExamActive();
      }
    });
    document.getElementById("udemyExamNextBtn").addEventListener("click", () => {
      const ex = getActiveExam();
      if (ex && ex.currentIdx < ex.order.length - 1) {
        ex.currentIdx += 1;
        saveState();
        renderExamActive();
      }
    });
    document.getElementById("udemyExamClearChoiceBtn").addEventListener("click", () => {
      const ex = getActiveExam();
      if (!ex) return;
      delete ex.answers[ex.order[ex.currentIdx]];
      saveState();
      renderExamActive();
    });
    document.getElementById("udemyExamSubmitBtn").addEventListener("click", () => {
      const ex = getActiveExam();
      if (!ex) return;
      const unanswered = ex.order.filter((uid) => (ex.answers[uid] || []).length === 0).length;
      document.getElementById("udemyExamUnansweredWarning").textContent =
        unanswered > 0 ? `${unanswered} unanswered. Submit anyway?` : `All ${ex.order.length} answered. Submit exam?`;
      document.getElementById("udemyExamSubmitConfirm").classList.remove("hidden");
    });
    document.getElementById("cancelUdemyExamSubmitBtn").addEventListener("click", () => {
      document.getElementById("udemyExamSubmitConfirm").classList.add("hidden");
    });
    document.getElementById("confirmUdemyExamSubmitBtn").addEventListener("click", submitActiveExam);
    document.getElementById("udemyExamReviewFilter").addEventListener("change", renderExamReviewList);
    document.getElementById("udemyExamBackToHubBtn").addEventListener("click", () => setUdemyView("hub"));
    document.getElementById("udemyExamRetakeBtn").addEventListener("click", () => {
      const setId = state.udemy.activeExamSet;
      if (setId) launchTimedExam(setId, true);
    });

    // ---------- Init ----------
    populateStudyFilters();
    syncStudyFilterInputs();
    const activeEx = getActiveExam();
    if (state.udemy.view === "exam" && activeEx && !activeEx.submitted) {
      activeEx.paused = true;
    }
    renderCurrentView();

    return {
      getStats: getStudyStats,
      refreshHub: () => { if (state.udemy.view === "hub") renderHub(); },
      handleKeydown: (e) => {
        if (state.udemy.view !== "study") return;
        const list = getFilteredStudyQuestions();
        const q = list[state.udemy.study.currentIdx];
        if (!q) return;
        const keyLower = e.key.toLowerCase();
        const num = Number(e.key);
        const letterIdx = LETTERS.indexOf(e.key.toUpperCase());
        const optIdx = num >= 1 && num <= q.options.length ? num - 1 : (letterIdx >= 0 && letterIdx < q.options.length ? letterIdx : -1);
        if (optIdx >= 0) {
          toggleStudyOption(q, optIdx);
        } else if (e.key === "Enter") {
          const checkBtn = document.getElementById("udemyCheckBtn");
          if (!checkBtn.disabled) checkBtn.click();
        } else if (e.key === "ArrowRight" || keyLower === "n") {
          document.getElementById("udemyNextBtn").click();
        } else if (e.key === "ArrowLeft" || keyLower === "p") {
          document.getElementById("udemyPrevBtn").click();
        } else if (keyLower === "b") {
          document.getElementById("udemyBookmarkBtn").click();
        }
      }
    };
  };
})();
