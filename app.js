(function () {
  "use strict";

  const STORAGE_KEY = "aif_c01_prep_state_v1";
  const EXAM_DURATION_SECONDS = 90 * 60;
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  const ALL_QUESTIONS = [
    ...(window.QUESTIONS_D1_D2 || []),
    ...(window.QUESTIONS_D3_D5 || []),
    ...(window.QUESTIONS_PDF_EXTRA || [])
  ];

  const QUESTION_BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  const DOMAIN_BY_ID = new Map((window.AIF_DOMAINS || []).map((d) => [d.id, d]));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function arraysEqual(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    const sa = [...a].sort((x, y) => x - y);
    const sb = [...b].sort((x, y) => x - y);
    return sa.every((v, idx) => v === sb[idx]);
  }

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function toggleOptionChoice(current, optIdx, maxAllowed) {
    if (maxAllowed <= 1) return [optIdx];
    const prev = Array.isArray(current) ? current : [];
    if (prev.includes(optIdx)) return prev.filter((i) => i !== optIdx);
    if (prev.length < maxAllowed) return [...prev, optIdx];
    return [...prev.slice(1), optIdx];
  }

  function buildWeightedMockOrder() {
    const selected = [];
    (window.AIF_DOMAINS || []).forEach((d) => {
      const pool = shuffleArray(ALL_QUESTIONS.filter((q) => q.domain === d.id));
      selected.push(...pool.slice(0, d.targetCount));
    });
    return shuffleArray(selected.map((q) => q.id));
  }

  function loadState() {
    const allIds = ALL_QUESTIONS.map((q) => q.id);
    const fallback = {
      theme: "pdf",
      themeVersion: 2,
      activeTab: "guide",
      drill: {
        answers: {},
        checked: {},
        bookmarks: [],
        order: allIds,
        currentIdx: 0,
        domainFilter: "all",
        topicFilter: "all",
        search: ""
      },
      exam: null,
      flashcards: {
        order: (window.FLASHCARDS || []).map((_, idx) => idx),
        currentPos: 0,
        mastered: [],
        reviewOnly: false,
        catFilter: "all",
        search: ""
      }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const merged = {
        ...fallback,
        ...parsed,
        drill: { ...fallback.drill, ...(parsed.drill || {}) },
        flashcards: { ...fallback.flashcards, ...(parsed.flashcards || {}) }
      };
      // Merge newly added PDF question IDs into existing drill order cleanly
      const existingSet = new Set(merged.drill.order || []);
      const missingIds = allIds.filter((id) => !existingSet.has(id));
      merged.drill.order = [...(merged.drill.order || []).filter((id) => QUESTION_BY_ID.has(id)), ...missingIds];
      // Merge newly added flashcard indices (e.g. 24 -> 1000) while preserving existing mastered indices
      const totalCards = (window.FLASHCARDS || []).length;
      const existingFc = new Set((merged.flashcards.order || []).filter((i) => i >= 0 && i < totalCards));
      const missingFc = [];
      for (let i = 0; i < totalCards; i += 1) {
        if (!existingFc.has(i)) missingFc.push(i);
      }
      merged.flashcards.order = [...(merged.flashcards.order || []).filter((i) => i >= 0 && i < totalCards), ...missingFc];
      // Migrate v1 users once to the new PDF light aesthetic & Study Guide landing tab while keeping mock score intact
      if (!parsed.themeVersion || parsed.themeVersion < 2) {
        merged.theme = "pdf";
        merged.themeVersion = 2;
        merged.activeTab = "guide";
      }
      return merged;
    } catch (_err) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore storage errors
    }
  }

  const state = loadState();
  let examTimerHandle = null;
  let udemyApi = null;

  // ---------- Theme & Navigation ----------
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggleBtn.textContent = theme === "pdf" ? "Dark" : "Paper";
  }
  applyTheme(state.theme || "pdf");
  themeToggleBtn.addEventListener("click", () => {
    state.theme = state.theme === "pdf" ? "dark" : "pdf";
    applyTheme(state.theme);
    saveState();
  });

  const navBtns = Array.from(document.querySelectorAll(".nav-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  function switchTab(tabName) {
    state.activeTab = tabName;
    navBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    tabPanels.forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
    saveState();
  }
  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  window.onGuideNavigate = switchTab;

  function updateGlobalStats() {
    const checkedIds = Object.keys(state.drill.checked).filter((k) => state.drill.checked[k]);
    const correctCount = checkedIds.filter((id) => {
      const q = QUESTION_BY_ID.get(Number(id));
      return q && arraysEqual(state.drill.answers[id] || [], q.answer);
    }).length;
    const total = ALL_QUESTIONS.length;
    const udemyStats = udemyApi ? udemyApi.getStats() : null;
    const pill = document.getElementById("globalStatsPill");
    const drillStr = `${checkedIds.length}/${total} Drill` +
      (checkedIds.length ? ` (${Math.round((correctCount / checkedIds.length) * 100)}%)` : "");
    const udemyStr = udemyStats ? ` • ${udemyStats.studied}/${udemyStats.total} Udemy` : "";
    pill.textContent = `${drillStr}${udemyStr}`;
  }

  // ---------- Tab 1: Reddit Intel ----------
  function renderIntelTab() {
    const intel = window.REDDIT_INSIGHTS;
    document.getElementById("redditSummaryText").textContent = intel.summary;

    const snapEl = document.getElementById("examSnapshotGrid");
    snapEl.innerHTML = intel.examSnapshot
      .map((s) => `<div class="snapshot-tile"><span>${escapeHtml(s.label)}</span><strong>${escapeHtml(s.value)}</strong></div>`)
      .join("");

    const barsEl = document.getElementById("domainOverviewBars");
    barsEl.innerHTML = (window.AIF_DOMAINS || [])
      .map((d) => `
        <div class="domain-bar-row">
          <div class="domain-bar-top">
            <span>${escapeHtml(d.name)}</span>
            <span>${d.weight}% (${d.targetCount} Qs in mock)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width: ${d.weight}%"></div></div>
        </div>
      `)
      .join("");

    const pillarsEl = document.getElementById("redditPillarsGrid");
    pillarsEl.innerHTML = intel.highYieldPillars
      .map((p) => `
        <div class="card pillar-card">
          <div>
            <h4>${escapeHtml(p.title)}</h4>
            <ul>${p.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
          </div>
          <div>
            <button class="btn btn-secondary btn-xs pillar-drill-btn" data-topic="${escapeHtml(p.topicFilter)}">
              Drill ${escapeHtml(p.topicFilter)} Questions &rarr;
            </button>
          </div>
        </div>
      `)
      .join("");

    pillarsEl.querySelectorAll(".pillar-drill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.drill.domainFilter = "all";
        state.drill.topicFilter = `tag:${btn.dataset.topic}`;
        state.drill.search = "";
        state.drill.currentIdx = 0;
        syncDrillFilterInputs();
        renderDrill();
        switchTab("drill");
      });
    });

    document.getElementById("redditTipsList").innerHTML = intel.redditTips
      .map((t) => `<li>${escapeHtml(t)}</li>`)
      .join("");

    const hotCount = ALL_QUESTIONS.filter((q) => q.redditHot).length;
    const startHotBtn = document.getElementById("startHotDrillBtn");
    startHotBtn.textContent = `Drill ${hotCount} High-Yield Questions`;
    startHotBtn.addEventListener("click", () => {
      state.drill.domainFilter = "all";
      state.drill.topicFilter = "redditHot";
      state.drill.search = "";
      state.drill.currentIdx = 0;
      syncDrillFilterInputs();
      renderDrill();
      switchTab("drill");
    });

    document.getElementById("startMockFromHeroBtn").addEventListener("click", () => {
      switchTab("exam");
    });
    const udemyHeroBtn = document.getElementById("startUdemyFromHeroBtn");
    if (udemyHeroBtn) {
      udemyHeroBtn.addEventListener("click", () => switchTab("udemy"));
    }
  }

  // ---------- Tab 2: Rapid Drill ----------
  const drillDomainFilter = document.getElementById("drillDomainFilter");
  const drillTopicFilter = document.getElementById("drillTopicFilter");
  const drillSearchInput = document.getElementById("drillSearchInput");

  function populateDrillFilters() {
    drillDomainFilter.querySelector("option[value='all']").textContent = `All Domains (${ALL_QUESTIONS.length})`;
    (window.AIF_DOMAINS || []).forEach((d) => {
      const count = ALL_QUESTIONS.filter((q) => q.domain === d.id).length;
      const opt = document.createElement("option");
      opt.value = String(d.id);
      opt.textContent = `${d.name} (${count})`;
      drillDomainFilter.appendChild(opt);
    });

    const tagCounts = new Map();
    ALL_QUESTIONS.forEach((q) => {
      (q.tags || []).forEach((t) => {
        tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
      });
    });
    const sortedTags = Array.from(tagCounts.entries()).sort((a, b) => b[1] - a[1]);
    sortedTags.forEach(([tag, cnt]) => {
      const opt = document.createElement("option");
      opt.value = `tag:${tag}`;
      opt.textContent = `Topic: ${tag} (${cnt})`;
      drillTopicFilter.appendChild(opt);
    });
  }

  function syncDrillFilterInputs() {
    drillDomainFilter.value = state.drill.domainFilter || "all";
    drillTopicFilter.value = state.drill.topicFilter || "all";
    drillSearchInput.value = state.drill.search || "";
  }

  function getFilteredDrillQuestions() {
    const ordered = state.drill.order
      .map((id) => QUESTION_BY_ID.get(id))
      .filter(Boolean);
    const domainVal = state.drill.domainFilter;
    const topicVal = state.drill.topicFilter;
    const searchVal = (state.drill.search || "").trim().toLowerCase();

    return ordered.filter((q) => {
      if (domainVal !== "all" && String(q.domain) !== domainVal) return false;
      if (topicVal === "redditHot" && !q.redditHot) return false;
      if (topicVal === "multi" && q.type !== "multi") return false;
      if (topicVal === "bookmarked" && !state.drill.bookmarks.includes(q.id)) return false;
      if (topicVal === "missed") {
        const checked = Boolean(state.drill.checked[q.id]);
        const ans = state.drill.answers[q.id] || [];
        if (!checked || arraysEqual(ans, q.answer)) return false;
      }
      if (topicVal.startsWith("tag:")) {
        const targetTag = topicVal.slice(4);
        if (!(q.tags || []).includes(targetTag)) return false;
      }
      if (searchVal) {
        const haystack = [q.question, ...(q.options || []), ...(q.tags || []), ...(q.optionReasons || [])]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(searchVal)) return false;
      }
      return true;
    });
  }

  function renderDrill() {
    const list = getFilteredDrillQuestions();
    document.getElementById("drillMatchCount").textContent = `Showing ${list.length} of ${ALL_QUESTIONS.length} questions`;

    const emptyEl = document.getElementById("drillEmptyState");
    const containerEl = document.getElementById("drillQuestionContainer");
    if (list.length === 0) {
      emptyEl.classList.remove("hidden");
      containerEl.classList.add("hidden");
      updateGlobalStats();
      return;
    }
    emptyEl.classList.add("hidden");
    containerEl.classList.remove("hidden");

    if (state.drill.currentIdx >= list.length) state.drill.currentIdx = 0;
    if (state.drill.currentIdx < 0) state.drill.currentIdx = list.length - 1;
    const q = list[state.drill.currentIdx];
    const domainMeta = DOMAIN_BY_ID.get(q.domain);

    document.getElementById("drillDomainBadge").textContent = domainMeta ? domainMeta.name : `Domain ${q.domain}`;
    document.getElementById("drillHotBadge").classList.toggle("hidden", !q.redditHot);
    document.getElementById("drillMultiBadge").classList.toggle("hidden", q.type !== "multi");
    document.getElementById("drillCounter").textContent = `Question ${state.drill.currentIdx + 1} of ${list.length} (#${q.id})`;

    const isBookmarked = state.drill.bookmarks.includes(q.id);
    const bmBtn = document.getElementById("drillBookmarkBtn");
    bmBtn.textContent = isBookmarked ? "Bookmarked ★" : "Bookmark";
    bmBtn.classList.toggle("btn-primary", isBookmarked);
    bmBtn.classList.toggle("btn-ghost", !isBookmarked);

    document.getElementById("drillTags").innerHTML = (q.tags || [])
      .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
      .join("");
    document.getElementById("drillPrompt").textContent = q.question;

    const selected = state.drill.answers[q.id] || [];
    const isChecked = Boolean(state.drill.checked[q.id]);

    const optionsEl = document.getElementById("drillOptions");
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
            <span class="option-key">${LETTERS[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");

    optionsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => toggleDrillOption(q, Number(btn.dataset.optIdx)));
    });

    const checkBtn = document.getElementById("drillCheckBtn");
    checkBtn.disabled = isChecked || (q.type === "multi" ? selected.length !== q.answer.length : selected.length === 0);
    checkBtn.textContent = isChecked ? "Checked" : (q.type === "multi" ? `Check Answer (${selected.length}/${q.answer.length})` : "Check Answer");

    document.getElementById("drillPrevBtn").disabled = list.length <= 1;
    document.getElementById("drillNextBtn").disabled = list.length <= 1;

    const expEl = document.getElementById("drillExplanation");
    if (isChecked) {
      expEl.classList.remove("hidden");
      const passed = arraysEqual(selected, q.answer);
      const banner = document.getElementById("drillResultBanner");
      banner.className = `explanation-header ${passed ? "pass" : "fail"}`;
      const ansLetters = q.answer.map((i) => LETTERS[i]).join(", ");
      banner.textContent = passed
        ? `Correct! Answer: ${ansLetters}`
        : `Incorrect. Correct Answer: ${ansLetters}`;

      document.getElementById("drillOptionReasons").innerHTML = q.options
        .map((_, idx) => {
          const isAns = q.answer.includes(idx);
          return `
            <div class="reason-item ${isAns ? "correct" : "wrong"}">
              <strong>${LETTERS[idx]}.</strong> ${escapeHtml(q.optionReasons[idx] || "")}
            </div>
          `;
        })
        .join("");
    } else {
      expEl.classList.add("hidden");
    }

    const checkedInList = list.filter((item) => state.drill.checked[item.id]);
    const correctInList = checkedInList.filter((item) => arraysEqual(state.drill.answers[item.id] || [], item.answer));
    document.getElementById("drillAccuracyLabel").textContent = checkedInList.length
      ? `${Math.round((correctInList.length / checkedInList.length) * 100)}% (${correctInList.length}/${checkedInList.length})`
      : "0 studied";

    const palEl = document.getElementById("drillPaletteGrid");
    palEl.innerHTML = list
      .map((item, i) => {
        const classes = ["pal-btn"];
        if (i === state.drill.currentIdx) classes.push("current");
        if (state.drill.checked[item.id]) {
          classes.push(arraysEqual(state.drill.answers[item.id] || [], item.answer) ? "correct" : "wrong");
        } else if ((state.drill.answers[item.id] || []).length > 0) {
          classes.push("answered");
        }
        if (state.drill.bookmarks.includes(item.id)) classes.push("bookmarked");
        return `<button class="${classes.join(" ")}" data-idx="${i}" title="Question #${item.id}">${i + 1}</button>`;
      })
      .join("");

    palEl.querySelectorAll(".pal-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.drill.currentIdx = Number(b.dataset.idx);
        saveState();
        renderDrill();
      });
    });

    updateGlobalStats();
  }

  function toggleDrillOption(q, optIdx) {
    if (state.drill.checked[q.id]) return;
    state.drill.answers[q.id] = toggleOptionChoice(state.drill.answers[q.id], optIdx, q.type === "single" ? 1 : q.answer.length);
    saveState();
    renderDrill();
  }

  drillDomainFilter.addEventListener("change", () => {
    state.drill.domainFilter = drillDomainFilter.value;
    state.drill.currentIdx = 0;
    saveState();
    renderDrill();
  });
  drillTopicFilter.addEventListener("change", () => {
    state.drill.topicFilter = drillTopicFilter.value;
    state.drill.currentIdx = 0;
    saveState();
    renderDrill();
  });
  drillSearchInput.addEventListener("input", () => {
    state.drill.search = drillSearchInput.value;
    state.drill.currentIdx = 0;
    saveState();
    renderDrill();
  });
  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    state.drill.domainFilter = "all";
    state.drill.topicFilter = "all";
    state.drill.search = "";
    state.drill.currentIdx = 0;
    syncDrillFilterInputs();
    saveState();
    renderDrill();
  });
  document.getElementById("shuffleDrillBtn").addEventListener("click", () => {
    state.drill.order = shuffleArray(ALL_QUESTIONS.map((q) => q.id));
    state.drill.currentIdx = 0;
    saveState();
    renderDrill();
  });
  document.getElementById("resetDrillBtn").addEventListener("click", () => {
    document.getElementById("resetDrillConfirm").classList.remove("hidden");
  });
  document.getElementById("cancelResetDrillBtn").addEventListener("click", () => {
    document.getElementById("resetDrillConfirm").classList.add("hidden");
  });
  document.getElementById("confirmResetDrillBtn").addEventListener("click", () => {
    state.drill.answers = {};
    state.drill.checked = {};
    state.drill.bookmarks = [];
    state.drill.currentIdx = 0;
    document.getElementById("resetDrillConfirm").classList.add("hidden");
    saveState();
    renderDrill();
  });
  document.getElementById("drillBookmarkBtn").addEventListener("click", () => {
    const list = getFilteredDrillQuestions();
    const q = list[state.drill.currentIdx];
    if (!q) return;
    if (state.drill.bookmarks.includes(q.id)) {
      state.drill.bookmarks = state.drill.bookmarks.filter((id) => id !== q.id);
    } else {
      state.drill.bookmarks.push(q.id);
    }
    saveState();
    renderDrill();
  });
  document.getElementById("drillCheckBtn").addEventListener("click", () => {
    const list = getFilteredDrillQuestions();
    const q = list[state.drill.currentIdx];
    if (!q) return;
    state.drill.checked[q.id] = true;
    saveState();
    renderDrill();
  });
  document.getElementById("drillPrevBtn").addEventListener("click", () => {
    const list = getFilteredDrillQuestions();
    if (list.length <= 1) return;
    state.drill.currentIdx = (state.drill.currentIdx - 1 + list.length) % list.length;
    saveState();
    renderDrill();
  });
  document.getElementById("drillNextBtn").addEventListener("click", () => {
    const list = getFilteredDrillQuestions();
    if (list.length <= 1) return;
    state.drill.currentIdx = (state.drill.currentIdx + 1) % list.length;
    saveState();
    renderDrill();
  });

  // ---------- Tab 3: 65-Question Timed Mock Exam ----------
  const examIntroView = document.getElementById("examIntroView");
  const examActiveView = document.getElementById("examActiveView");
  const examResultView = document.getElementById("examResultView");
  const resumeExamBtn = document.getElementById("resumeExamBtn");

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function stopExamTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    examTimerHandle = setInterval(() => {
      if (!state.exam || state.exam.submitted || state.exam.paused) return;
      state.exam.secondsRemaining = Math.max(0, state.exam.secondsRemaining - 1);
      document.getElementById("examTimerDisplay").textContent = formatDuration(state.exam.secondsRemaining);
      if (state.exam.secondsRemaining % 5 === 0) saveState();
      if (state.exam.secondsRemaining <= 0) {
        submitExam();
      }
    }, 1000);
  }

  function startNewExam() {
    stopExamTimer();
    state.exam = {
      order: buildWeightedMockOrder(),
      answers: {},
      flagged: [],
      currentIdx: 0,
      secondsRemaining: EXAM_DURATION_SECONDS,
      paused: false,
      submitted: false
    };
    saveState();
    renderExam();
    startExamTimer();
  }

  function renderExam() {
    const ex = state.exam;
    if (!ex) {
      examIntroView.classList.remove("hidden");
      examActiveView.classList.add("hidden");
      examResultView.classList.add("hidden");
      resumeExamBtn.classList.add("hidden");
      return;
    }
    if (ex.submitted) {
      stopExamTimer();
      examIntroView.classList.add("hidden");
      examActiveView.classList.add("hidden");
      examResultView.classList.remove("hidden");
      renderExamResults();
      return;
    }

    resumeExamBtn.classList.remove("hidden");
    examIntroView.classList.add("hidden");
    examActiveView.classList.remove("hidden");
    examResultView.classList.add("hidden");

    const qList = ex.order.map((id) => QUESTION_BY_ID.get(id)).filter(Boolean);
    const q = qList[ex.currentIdx];
    const domainMeta = DOMAIN_BY_ID.get(q.domain);

    document.getElementById("examTimerDisplay").textContent = formatDuration(ex.secondsRemaining);
    document.getElementById("examPauseBtn").textContent = ex.paused ? "Resume" : "Pause";

    const answeredTotal = qList.filter((item) => (ex.answers[item.id] || []).length > 0).length;
    document.getElementById("examAnsweredCount").textContent = `${answeredTotal} / ${qList.length} answered`;
    document.getElementById("examFlaggedCount").textContent = `${ex.flagged.length} flagged`;

    document.getElementById("examDomainBadge").textContent = domainMeta ? domainMeta.name : `Domain ${q.domain}`;
    document.getElementById("examMultiBadge").classList.toggle("hidden", q.type !== "multi");
    document.getElementById("examCounter").textContent = `Question ${ex.currentIdx + 1} of ${qList.length}`;

    const isFlagged = ex.flagged.includes(q.id);
    const flagBtn = document.getElementById("examFlagBtn");
    flagBtn.textContent = isFlagged ? "Flagged ⚑" : "Flag for Review";
    flagBtn.classList.toggle("btn-primary", isFlagged);
    flagBtn.classList.toggle("btn-ghost", !isFlagged);

    document.getElementById("examPrompt").textContent = q.question;
    const selected = ex.answers[q.id] || [];

    const optionsEl = document.getElementById("examOptions");
    optionsEl.innerHTML = q.options
      .map((opt, idx) => `
        <button class="option-btn ${selected.includes(idx) ? "selected" : ""}" data-opt-idx="${idx}">
          <span class="option-key">${LETTERS[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `)
      .join("");

    optionsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.optIdx);
        ex.answers[q.id] = toggleOptionChoice(ex.answers[q.id], idx, q.type === "single" ? 1 : q.answer.length);
        saveState();
        renderExam();
      });
    });

    document.getElementById("examPrevBtn").disabled = ex.currentIdx === 0;
    document.getElementById("examNextBtn").disabled = ex.currentIdx === qList.length - 1;

    const palEl = document.getElementById("examPaletteGrid");
    palEl.innerHTML = qList
      .map((item, i) => {
        const classes = ["pal-btn"];
        if (i === ex.currentIdx) classes.push("current");
        if ((ex.answers[item.id] || []).length > 0) classes.push("answered");
        if (ex.flagged.includes(item.id)) classes.push("flagged");
        return `<button class="${classes.join(" ")}" data-idx="${i}">${i + 1}</button>`;
      })
      .join("");
    palEl.querySelectorAll(".pal-btn").forEach((b) => {
      b.addEventListener("click", () => {
        ex.currentIdx = Number(b.dataset.idx);
        saveState();
        renderExam();
      });
    });
  }

  function submitExam() {
    if (!state.exam) return;
    stopExamTimer();
    state.exam.submitted = true;
    state.exam.paused = true;
    document.getElementById("examSubmitConfirm").classList.add("hidden");
    saveState();
    renderExam();
  }

  function renderExamResults() {
    const ex = state.exam;
    const qList = ex.order.map((id) => QUESTION_BY_ID.get(id)).filter(Boolean);
    const correctTotal = qList.filter((q) => arraysEqual(ex.answers[q.id] || [], q.answer)).length;
    const pct = Math.round((correctTotal / qList.length) * 100);
    const scaled = Math.round(100 + (correctTotal / qList.length) * 900);
    const passed = scaled >= 700;

    const badgeEl = document.getElementById("examPassBadge");
    badgeEl.textContent = passed ? "PASS BENCHMARK MET (700+)" : "NEEDS REVIEW (< 700)";
    badgeEl.style.color = passed ? "var(--green)" : "var(--red)";
    document.getElementById("examScoreHeadline").textContent = `Estimated Scaled Score: ${scaled} / 1000 (${correctTotal}/${qList.length} • ${pct}%)`;
    const usedSec = EXAM_DURATION_SECONDS - ex.secondsRemaining;
    document.getElementById("examScoreSub").textContent = `Time used: ${formatDuration(usedSec)} of 90:00. Review every missed question below before tomorrow's exam.`;

    document.getElementById("examDomainBreakdown").innerHTML = (window.AIF_DOMAINS || [])
      .map((d) => {
        const dQs = qList.filter((q) => q.domain === d.id);
        const dCorrect = dQs.filter((q) => arraysEqual(ex.answers[q.id] || [], q.answer)).length;
        const dPct = dQs.length ? Math.round((dCorrect / dQs.length) * 100) : 0;
        return `
          <div class="domain-bar-row">
            <div class="domain-bar-top">
              <span>${escapeHtml(d.name)}</span>
              <span>${dCorrect}/${dQs.length} (${dPct}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width: ${dPct}%"></div></div>
          </div>
        `;
      })
      .join("");

    renderExamReviewList();
  }

  function renderExamReviewList() {
    const ex = state.exam;
    if (!ex || !ex.submitted) return;
    const filter = document.getElementById("examReviewFilter").value;
    const qList = ex.order.map((id) => QUESTION_BY_ID.get(id)).filter(Boolean);

    const filtered = qList
      .map((q, idx) => ({ q, examNum: idx + 1, isCorrect: arraysEqual(ex.answers[q.id] || [], q.answer) }))
      .filter((row) => {
        if (filter === "missed") return !row.isCorrect;
        if (filter === "flagged") return ex.flagged.includes(row.q.id);
        return true;
      });

    document.getElementById("examReviewCount").textContent = `Showing ${filtered.length} question(s)`;
    const container = document.getElementById("examReviewList");
    if (filtered.length === 0) {
      container.innerHTML = `<div class="card empty-state"><h3>Nothing in this filter!</h3><p class="muted">Try switching the review filter to inspect all questions.</p></div>`;
      return;
    }

    container.innerHTML = filtered
      .map(({ q, examNum, isCorrect }) => {
        const userAns = ex.answers[q.id] || [];
        const userStr = userAns.length ? userAns.map((i) => LETTERS[i]).join(", ") : "Unanswered";
        const rightStr = q.answer.map((i) => LETTERS[i]).join(", ");
        const domainMeta = DOMAIN_BY_ID.get(q.domain);
        return `
          <div class="card">
            <div class="q-meta-bar">
              <div class="q-badges">
                <span class="badge badge-domain">${escapeHtml(domainMeta ? domainMeta.name : `Domain ${q.domain}`)}</span>
                <span class="badge" style="background:${isCorrect ? "var(--green-soft)" : "var(--red-soft)"}; color:${isCorrect ? "var(--green)" : "var(--red)"}">
                  ${isCorrect ? "Correct" : "Missed"} • Exam Q#${examNum}
                </span>
              </div>
              <span class="muted">Your answer: <strong>${userStr}</strong> | Correct: <strong>${rightStr}</strong></span>
            </div>
            <p class="q-prompt">${escapeHtml(q.question)}</p>
            <div class="option-reasons">
              ${q.options
                .map((opt, idx) => `
                  <div class="reason-item ${q.answer.includes(idx) ? "correct" : "wrong"}">
                    <strong>${LETTERS[idx]}. ${escapeHtml(opt)}</strong><br/>
                    <span class="muted">${escapeHtml(q.optionReasons[idx] || "")}</span>
                  </div>
                `)
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  document.getElementById("beginExamBtn").addEventListener("click", startNewExam);
  document.getElementById("retakeExamBtn").addEventListener("click", startNewExam);
  resumeExamBtn.addEventListener("click", () => {
    renderExam();
    if (state.exam && !state.exam.submitted && !state.exam.paused) startExamTimer();
  });
  document.getElementById("examPauseBtn").addEventListener("click", () => {
    if (!state.exam) return;
    state.exam.paused = !state.exam.paused;
    saveState();
    renderExam();
    if (!state.exam.paused) startExamTimer();
  });
  document.getElementById("examFlagBtn").addEventListener("click", () => {
    const ex = state.exam;
    if (!ex) return;
    const qId = ex.order[ex.currentIdx];
    if (ex.flagged.includes(qId)) ex.flagged = ex.flagged.filter((id) => id !== qId);
    else ex.flagged.push(qId);
    saveState();
    renderExam();
  });
  document.getElementById("examPrevBtn").addEventListener("click", () => {
    if (state.exam && state.exam.currentIdx > 0) {
      state.exam.currentIdx -= 1;
      saveState();
      renderExam();
    }
  });
  document.getElementById("examNextBtn").addEventListener("click", () => {
    if (state.exam && state.exam.currentIdx < state.exam.order.length - 1) {
      state.exam.currentIdx += 1;
      saveState();
      renderExam();
    }
  });
  document.getElementById("examClearChoiceBtn").addEventListener("click", () => {
    const ex = state.exam;
    if (!ex) return;
    const qId = ex.order[ex.currentIdx];
    delete ex.answers[qId];
    saveState();
    renderExam();
  });
  document.getElementById("examSubmitBtn").addEventListener("click", () => {
    const ex = state.exam;
    if (!ex) return;
    const unanswered = ex.order.filter((id) => (ex.answers[id] || []).length === 0).length;
    document.getElementById("examUnansweredWarning").textContent =
      unanswered > 0 ? `${unanswered} unanswered. Submit anyway?` : "All 65 answered. Submit exam?";
    document.getElementById("examSubmitConfirm").classList.remove("hidden");
  });
  document.getElementById("cancelExamSubmitBtn").addEventListener("click", () => {
    document.getElementById("examSubmitConfirm").classList.add("hidden");
  });
  document.getElementById("confirmExamSubmitBtn").addEventListener("click", submitExam);
  document.getElementById("examReviewFilter").addEventListener("change", renderExamReviewList);

  // ---------- Tab 4: Matrices & Flashcards ----------
  const flashcardsPanel = document.getElementById("flashcardsPanel");
  const matricesPanel = document.getElementById("matricesPanel");
  const showFlashcardsSubBtn = document.getElementById("showFlashcardsSubBtn");
  const showMatricesSubBtn = document.getElementById("showMatricesSubBtn");
  const flashcardEl = document.getElementById("flashcardEl");

  showFlashcardsSubBtn.addEventListener("click", () => {
    flashcardsPanel.classList.remove("hidden");
    matricesPanel.classList.add("hidden");
    showFlashcardsSubBtn.className = "btn btn-primary btn-sm";
    showMatricesSubBtn.className = "btn btn-secondary btn-sm";
  });
  showMatricesSubBtn.addEventListener("click", () => {
    flashcardsPanel.classList.add("hidden");
    matricesPanel.classList.remove("hidden");
    showFlashcardsSubBtn.className = "btn btn-secondary btn-sm";
    showMatricesSubBtn.className = "btn btn-primary btn-sm";
  });

  const flashcardCatFilter = document.getElementById("flashcardCatFilter");
  const flashcardSearchInput = document.getElementById("flashcardSearchInput");
  const flashcardJumpInput = document.getElementById("flashcardJumpInput");

  function populateFlashcardFilters() {
    const cards = window.FLASHCARDS || [];
    const allOpt = flashcardCatFilter.querySelector("option[value='all']");
    if (allOpt) allOpt.textContent = `All Categories (${cards.length.toLocaleString()})`;
    const catCounts = new Map();
    cards.forEach((c) => {
      const cat = c.cat || "General";
      catCounts.set(cat, (catCounts.get(cat) || 0) + 1);
    });
    Array.from(catCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .forEach(([cat, cnt]) => {
        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = `${cat} (${cnt})`;
        flashcardCatFilter.appendChild(opt);
      });
    flashcardCatFilter.value = state.flashcards.catFilter || "all";
    flashcardSearchInput.value = state.flashcards.search || "";
  }

  function getActiveFlashcardIndices() {
    const fc = state.flashcards;
    const all = window.FLASHCARDS || [];
    const cat = fc.catFilter || "all";
    const qStr = (fc.search || "").trim().toLowerCase();
    return fc.order.filter((idx) => {
      if (idx < 0 || idx >= all.length) return false;
      const card = all[idx];
      if (fc.reviewOnly && fc.mastered.includes(idx)) return false;
      if (cat !== "all" && (card.cat || "General") !== cat) return false;
      if (qStr) {
        const hay = `${card.cat || ""} ${card.front} ${card.back}`.toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });
  }

  function renderFlashcard() {
    const cards = window.FLASHCARDS || [];
    const active = getActiveFlashcardIndices();
    const fc = state.flashcards;
    document.getElementById("flashcardKnownText").textContent = ` • ${fc.mastered.length} of ${cards.length} mastered`;
    document.getElementById("reviewOnlyCardsBtn").textContent = fc.reviewOnly ? "Filter: Showing Need Review" : "Filter: Need Review";
    flashcardJumpInput.max = String(Math.max(1, active.length));

    flashcardEl.classList.remove("flipped");
    const catBadge = document.getElementById("flashcardCatBadge");
    if (active.length === 0) {
      catBadge.textContent = "No Match";
      document.getElementById("flashcardProgressText").textContent = `0 of ${cards.length} shown`;
      document.getElementById("flashcardFrontText").textContent = fc.search || fc.catFilter !== "all"
        ? "No flashcards match the current category or search filter."
        : "You marked every flashcard as mastered.";
      document.getElementById("flashcardBackText").textContent = "Clear your filter or click 'Reset Deck' to review cards again.";
      return;
    }

    if (fc.currentPos >= active.length) fc.currentPos = 0;
    if (fc.currentPos < 0) fc.currentPos = active.length - 1;
    const cardIdx = active[fc.currentPos];
    const card = cards[cardIdx];
    catBadge.textContent = card.cat || "AIF-C01";
    document.getElementById("flashcardProgressText").textContent = `Card ${fc.currentPos + 1} of ${active.length}`;
    document.getElementById("flashcardFrontText").textContent = card.front;
    document.getElementById("flashcardBackText").textContent = card.back;
  }

  flashcardCatFilter.addEventListener("change", () => {
    state.flashcards.catFilter = flashcardCatFilter.value;
    state.flashcards.currentPos = 0;
    saveState();
    renderFlashcard();
  });
  flashcardSearchInput.addEventListener("input", () => {
    state.flashcards.search = flashcardSearchInput.value;
    state.flashcards.currentPos = 0;
    saveState();
    renderFlashcard();
  });
  flashcardJumpInput.addEventListener("change", () => {
    const active = getActiveFlashcardIndices();
    const num = Number(flashcardJumpInput.value);
    if (Number.isFinite(num) && num >= 1 && num <= active.length) {
      state.flashcards.currentPos = num - 1;
      saveState();
      renderFlashcard();
    }
  });

  flashcardEl.addEventListener("click", () => flashcardEl.classList.toggle("flipped"));
  flashcardEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flashcardEl.classList.toggle("flipped");
    }
  });
  document.getElementById("prevCardBtn").addEventListener("click", () => {
    const active = getActiveFlashcardIndices();
    if (!active.length) return;
    state.flashcards.currentPos = (state.flashcards.currentPos - 1 + active.length) % active.length;
    saveState();
    renderFlashcard();
  });
  document.getElementById("nextCardBtn").addEventListener("click", () => {
    const active = getActiveFlashcardIndices();
    if (!active.length) return;
    state.flashcards.currentPos = (state.flashcards.currentPos + 1) % active.length;
    saveState();
    renderFlashcard();
  });
  document.getElementById("masteredCardBtn").addEventListener("click", () => {
    const active = getActiveFlashcardIndices();
    if (!active.length) return;
    const cardIdx = active[state.flashcards.currentPos];
    if (!state.flashcards.mastered.includes(cardIdx)) state.flashcards.mastered.push(cardIdx);
    const nextActive = getActiveFlashcardIndices();
    if (nextActive.length) state.flashcards.currentPos = (state.flashcards.currentPos + (state.flashcards.reviewOnly ? 0 : 1)) % nextActive.length;
    saveState();
    renderFlashcard();
  });
  document.getElementById("needReviewCardBtn").addEventListener("click", () => {
    const active = getActiveFlashcardIndices();
    if (!active.length) return;
    const cardIdx = active[state.flashcards.currentPos];
    state.flashcards.mastered = state.flashcards.mastered.filter((i) => i !== cardIdx);
    state.flashcards.currentPos = (state.flashcards.currentPos + 1) % active.length;
    saveState();
    renderFlashcard();
  });
  document.getElementById("shuffleCardsBtn").addEventListener("click", () => {
    state.flashcards.order = shuffleArray((window.FLASHCARDS || []).map((_, idx) => idx));
    state.flashcards.currentPos = 0;
    saveState();
    renderFlashcard();
  });
  document.getElementById("reviewOnlyCardsBtn").addEventListener("click", () => {
    state.flashcards.reviewOnly = !state.flashcards.reviewOnly;
    state.flashcards.currentPos = 0;
    saveState();
    renderFlashcard();
  });
  document.getElementById("resetCardsBtn").addEventListener("click", () => {
    state.flashcards.mastered = [];
    state.flashcards.reviewOnly = false;
    state.flashcards.catFilter = "all";
    state.flashcards.search = "";
    state.flashcards.currentPos = 0;
    flashcardCatFilter.value = "all";
    flashcardSearchInput.value = "";
    flashcardJumpInput.value = "";
    saveState();
    renderFlashcard();
  });

  function renderMatrices() {
    const cs = window.CHEAT_SHEET;
    document.getElementById("customizationTable").innerHTML = `
      <thead><tr><th>Approach</th><th>When to Use</th><th>Cost &amp; Effort</th><th>Exam Trap to Avoid</th></tr></thead>
      <tbody>${cs.customizationMatrix.map((r) => `
        <tr><td><strong>${escapeHtml(r.approach)}</strong></td><td>${escapeHtml(r.whenToUse)}</td><td>${escapeHtml(r.costEffort)}</td><td>${escapeHtml(r.trap)}</td></tr>
      `).join("")}</tbody>
    `;
    document.getElementById("novaTable").innerHTML = `
      <thead><tr><th>Model</th><th>Modalities</th><th>Context</th><th>Best For</th></tr></thead>
      <tbody>${cs.novaMatrix.map((r) => `
        <tr><td><strong>${escapeHtml(r.model)}</strong></td><td>${escapeHtml(r.modalities)}</td><td>${escapeHtml(r.context)}</td><td>${escapeHtml(r.bestFor)}</td></tr>
      `).join("")}</tbody>
    `;
    document.getElementById("metricsTable").innerHTML = `
      <thead><tr><th>Metric</th><th>Category</th><th>What It Measures / When to Pick</th></tr></thead>
      <tbody>${cs.metricsMatrix.map((r) => `
        <tr><td><strong>${escapeHtml(r.metric)}</strong></td><td>${escapeHtml(r.category)}</td><td>${escapeHtml(r.bestFor)}</td></tr>
      `).join("")}</tbody>
    `;
    document.getElementById("servicePairsTable").innerHTML = `
      <thead><tr><th>Service Comparison</th><th>Key Distinction on Exam</th></tr></thead>
      <tbody>${cs.servicePairs.map((r) => `
        <tr><td><strong>${escapeHtml(r.pair)}</strong></td><td>${escapeHtml(r.distinction)}</td></tr>
      `).join("")}</tbody>
    `;
  }

  // ---------- Keyboard Shortcuts ----------
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "select" || tag === "textarea") return;

    if (state.activeTab === "drill") {
      const list = getFilteredDrillQuestions();
      const q = list[state.drill.currentIdx];
      if (!q) return;
      const num = Number(e.key);
      if (num >= 1 && num <= q.options.length) {
        toggleDrillOption(q, num - 1);
      } else if (e.key === "Enter") {
        const checkBtn = document.getElementById("drillCheckBtn");
        if (!checkBtn.disabled) checkBtn.click();
      } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "n") {
        document.getElementById("drillNextBtn").click();
      } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "p") {
        document.getElementById("drillPrevBtn").click();
      } else if (e.key.toLowerCase() === "f") {
        document.getElementById("drillBookmarkBtn").click();
      }
    } else if (state.activeTab === "udemy" && udemyApi) {
      udemyApi.handleKeydown(e);
    } else if (state.activeTab === "cheatsheet" && !flashcardsPanel.classList.contains("hidden")) {
      if (e.key === " ") {
        e.preventDefault();
        flashcardEl.classList.toggle("flipped");
      } else if (e.key === "ArrowRight") {
        document.getElementById("nextCardBtn").click();
      } else if (e.key === "ArrowLeft") {
        document.getElementById("prevCardBtn").click();
      }
    }
  });

  // ---------- Boot ----------
  if (window.renderPdfStudyGuide) window.renderPdfStudyGuide();
  if (window.initUdemyModule) {
    udemyApi = window.initUdemyModule({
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
    });
  }
  renderIntelTab();
  populateDrillFilters();
  syncDrillFilterInputs();
  renderDrill();
  if (state.exam && !state.exam.submitted) {
    resumeExamBtn.classList.remove("hidden");
  } else if (state.exam && state.exam.submitted) {
    renderExam();
  }
  populateFlashcardFilters();
  renderFlashcard();
  renderMatrices();
  switchTab(state.activeTab || "guide");
})();
