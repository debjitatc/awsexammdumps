(() => {
  const Q = window.QUESTIONS, CS = window.CASE_STUDIES, PS = window.PRACTICE_SETS || [];
  const KEY = "aifc01_practice_v1";
  const L = "ABCDEFGHIJ";
  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastEl = document.getElementById("toast");

  let S = null;            // exam state (persisted)
  let view = "start";      // start | exam | review | results
  let modal = null;        // {ok, cancel}
  let reviewFilter = "all";
  let resultFilter = "all";

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const same = (a, b) => a.length === b.length && [...a].sort().every((v, i) => v === [...b].sort()[i]);
  const save = () => { try { if (S) S.updated = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const clear = () => { try { localStorage.removeItem(KEY); } catch (e) {} };

  /* ---------- Cloud sync (Pinecone, called straight from the browser; no backend) ---------- */
  const syncCfg = () => window.SYNC_CONFIG || null;
  const syncOn = () => { const c = syncCfg(); return !!(c && c.key && c.host); };
  async function pc(path, opts = {}) {
    const c = syncCfg(), ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch("https://" + c.host + path, Object.assign({ signal: ctl.signal, headers: { "Api-Key": c.key, "Content-Type": "application/json", "X-Pinecone-API-Version": "2025-04" } }, opts));
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally { clearTimeout(timer); }
  }
  let syncFailToast = 0;
  function pushState() {
    if (!syncOn() || !S) return;
    save();
    pc("/vectors/upsert", { method: "POST", body: JSON.stringify({ namespace: "aif", vectors: [{ id: "state", values: [1, 0], metadata: { data: JSON.stringify(S), updated: S.updated } }] }) })
      .catch(() => { if (Date.now() - syncFailToast > 20000) { syncFailToast = Date.now(); toast("Cloud sync failed. Progress is still saved on this device."); } });
  }
  async function pullState() {
    const r = await pc("/vectors/fetch?ids=state&namespace=aif");
    const v = r.vectors && r.vectors.state;
    if (!v || !v.metadata || !v.metadata.data) return null;
    try { const s = JSON.parse(v.metadata.data); return s && Array.isArray(s.order) && s.answers ? s : null; } catch (e) { return null; }
  }
  function clearRemote() {
    if (syncOn()) pc("/vectors/delete", { method: "POST", body: JSON.stringify({ namespace: "aif", ids: ["state"] }) }).catch(() => {});
  }


  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  const curId = () => S.order[S.cur];
  const ans = id => S.answers[id] || [];
  const isHS = q => !!(q.rows && q.rows.length);
  const needed = q => isHS(q) ? q.rows.length : q.a.length;
  const given = id => isHS(Q[id]) ? ans(id).filter(v => v != null).length : ans(id).length;
  const isRight = id => {
    const q = Q[id], a = ans(id);
    return isHS(q) ? q.a.every((v, i) => a[i] === v) : same(a, q.a);
  };
  const status = id => {
    const n = given(id), need = needed(Q[id]);
    return n === 0 ? "un" : n < need ? "inc" : "ok";
  };

  /* ---------- Start ---------- */
  function renderStart() {
    view = "start";
    const saved = load();
    const resumable = saved && !saved.finished;
    const nRep = Q.filter(q => q.seen > 1).length, nReg = Q.length;
    const startImp = new URLSearchParams(location.search).has("imp");
    const reqSet = new URLSearchParams(location.search).get("set");
    const defaultSet = startImp ? "all" : (PS.some(p => p.id === reqSet) ? reqSet : (PS[0] ? PS[0].id : "all"));
    const setOpts = `<option value="all" ${defaultSet === "all" ? "selected" : ""}>All practice sets (${nReg})</option>` +
      PS.map(p => `<option value="${esc(p.id)}" ${defaultSet === p.id ? "selected" : ""}>${esc(p.label)} (${p.count})</option>`).join("");
    app.innerHTML = `
    <div class="topbar"><span class="title">AWS Certified AI Practitioner (AIF-C01)</span><span>Practice Exam</span></div>
    <div class="content"><div class="start">
      <h1>AWS Certified AI Practitioner AIF-C01</h1>
      <p class="sub">Practice exam styled after the Pearson OnVUE exam interface. <span id="poolinfo">${nReg} questions across ${PS.length} practice sets (${PS.map(p => p.id).join(", ")}). ${nRep} repeated across sets.</span></p>
      <div class="card"><h2>Exam settings</h2>
        <div class="row"><label class="l" for="pset">Practice set</label><select id="pset">${setOpts}</select></div>
        <div class="row"><label class="l" for="cnt">Number of questions</label><input id="cnt" type="number" min="1" max="${nReg}" value="${nReg}"></div>
        <div class="row"><label class="l" for="shuf">Randomize question order</label><input id="shuf" type="checkbox" checked></div>
        <div class="row"><label class="l" for="imp">Only repeated questions (${nRep})</label><input id="imp" type="checkbox" ${startImp ? "checked" : ""}> <a href="imp.html">view list</a></div>
        <div class="row"><label class="l" for="prac">Practice mode (show answers)</label><input id="prac" type="checkbox" checked></div>
        <div class="row" style="margin-top:18px">
          <button class="btn primary" id="begin">Begin Exam</button>
          ${resumable ? `<button class="btn" id="resume">Resume previous exam</button>` : ""}
        </div>
      </div>
      <div class="card"><h2>Cloud sync</h2>
        <p id="syncstatus" style="margin:0"></p>
      </div>
      <div class="card kbcard"><h2>Keyboard shortcuts</h2>${shortcutsTable()}</div>
      <p class="note">Scoring is an approximation of the real exam: scaled score = 100 + 900 × (correct ÷ total), pass at 700. A multiple-response question is correct only when you select exactly the right set. Progress is saved in this browser.</p>
    </div></div>`;
    const syncPool = () => {
      const pset = document.getElementById("pset").value;
      const imp = document.getElementById("imp").checked;
      const t = Q.filter(q => (pset === "all" || q.set === pset) && (!imp || q.seen > 1)).length;
      const c = document.getElementById("cnt");
      c.max = Math.max(1, t); c.value = t;
    };
    document.getElementById("pset").onchange = syncPool;
    document.getElementById("imp").onchange = syncPool;
    syncPool();
    document.getElementById("begin").onclick = begin;
    if (resumable) document.getElementById("resume").onclick = () => { S = saved; renderExam(); };
    setupSyncCard(saved, resumable);
  }

  function setupSyncCard(saved, resumable) {
    const st = document.getElementById("syncstatus"), on = syncOn();
    st.textContent = on ? "Cloud sync is on. Progress uploads each time you press Next or Previous, so you can continue on any device." : "Cloud sync is off (no key in sync-config.js). Progress is saved only in this browser.";
    if (!on) return;
    st.textContent += " Checking the cloud...";
    pullState().then(remote => {
      st.textContent = "Cloud sync is on. Progress uploads each time you press Next or Previous, so you can continue on any device.";
      if (!remote || remote.finished || !(remote.updated > ((saved && saved.updated) || 0) || !resumable)) return;
      const row = document.getElementById("begin").parentNode, b = document.createElement("button");
      b.className = "btn primary"; b.id = "resumecloud";
      b.textContent = "Resume from cloud (saved " + new Date(remote.updated).toLocaleString() + ")";
      b.onclick = () => { S = remote; save(); renderExam(); };
      row.appendChild(b);
      st.textContent += " A newer exam was found in the cloud.";
    }).catch(() => { st.textContent = "Cloud sync is on, but the cloud could not be reached right now. Progress is still saved on this device."; });
  }



  function shortcutsTable() {
    const rows = [
      ["Alt + N  or  →", "Next question"],
      ["Alt + P  or  ←", "Previous question"],
      ["Alt + F", "Flag / unflag question for review"],
      ["Alt + V", "Open the review screen"],
      ["Alt + E", "End exam"],
      ["Alt + A", "Show answer (practice mode)"],
      ["Alt + H", "Show this help"],
      ["A – E  or  1 – 5", "Select / deselect an answer option"],
      ["Esc", "Close dialog / return to question from review"]
    ];
    return `<table class="keys">${rows.map(r => `<tr><td><kbd>${r[0].replace(/  or  /g, "</kbd> or <kbd>")}</kbd></td><td>${r[1]}</td></tr>`).join("")}</table>`;
  }

  function begin() {
    let n = parseInt(document.getElementById("cnt").value, 10);
    const pset = document.getElementById("pset").value;
    const wantRep = document.getElementById("imp").checked;
    let order = Q.map((_, i) => i).filter(i => (pset === "all" || Q[i].set === pset) && (!wantRep || Q[i].seen > 1));
    if (!order.length) { toast(wantRep ? "No repeated questions in this selection." : "No questions available."); return; }
    n = Math.min(order.length, Math.max(1, n || order.length));
    if (document.getElementById("shuf").checked) {
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    }
    order = order.slice(0, n);
    S = { set: pset, order, answers: {}, flags: {}, revealed: {}, cur: 0, practice: document.getElementById("prac").checked, finished: false };
    save(); renderExam(); pushState();
  }

  /* ---------- Exam ---------- */
  function topbar(mid) {
    const setTag = S && S.set && S.set !== "all" ? ` · ${S.set}` : "";
    return `<div class="topbar"><span class="title">AWS Certified AI Practitioner (AIF-C01)${esc(setTag)}</span><span class="mid">${mid}</span></div>`;
  }

  function renderExam() {
    view = "exam";
    const id = curId(), q = Q[id], sel = ans(id), hs = isHS(q), multi = !hs && q.a.length > 1;
    const revealed = S.practice && S.revealed[id];
    let head = "";
    if (q.cs) {
      const group = S.order.filter(i => Q[i].cs === q.cs);
      const pos = group.indexOf(id) + 1;
      head = `<p class="cs-title">Case Study - ${group.length} Question${group.length > 1 ? "s" : ""}</p>
              <p class="cs-text">${esc(CS[q.cs])}</p>
              <p class="qn">Question ${pos} of ${group.length}</p>`;
    }
    const correctTxt = hs ? q.rows.map((r, i) => `${esc(r)} → ${esc(q.o[q.a[i]])}`).join("<br>") : q.a.map(i => L[i]).join(", ");
    const opts = hs ? q.rows.map((r, ri) => {
      const good = sel[ri] === q.a[ri];
      return `<div class="hsrow"><label for="hs${ri}">${esc(r)}</label><select id="hs${ri}" data-r="${ri}" ${revealed ? "disabled" : ""}><option value="">Select...</option>${q.o.map((t, i) => `<option value="${i}" ${sel[ri] === i ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>${revealed ? `<span class="hsmark ${good ? "okt" : "badt"}">${good ? "&#10003;" : "&#10007;"}</span>` : ""}</div>`;
    }).join("") : q.o.map((t, i) => {
      let cls = "opt" + (multi ? "" : " radio") + (sel.includes(i) ? " sel" : "");
      if (revealed) { if (q.a.includes(i)) cls += " ok"; else if (sel.includes(i)) cls += " bad"; }
      return `<div class="opt${cls.slice(3)}" tabindex="0" data-i="${i}" role="${multi ? "checkbox" : "radio"}" aria-checked="${sel.includes(i)}"><span class="box"></span><span class="key">${L[i]}.</span><span>${esc(t)}</span></div>`;
    }).join("");
    const last = S.cur === S.order.length - 1;
    app.innerHTML = `
      ${topbar(`Question ${S.cur + 1} of ${S.order.length}`)}
      <div class="content"><div class="inner">
        ${head}
        <p class="qtext">${esc(q.q)}</p>
        ${multi && !q.q.includes("Select") ? `<p class="hint">Select ${q.a.length}.</p>` : ""}
        <div id="opts">${opts}</div>
        ${revealed ? `<div class="explain"><b>Correct answer: ${correctTxt}</b>${esc(q.e)}</div>` : ""}
      </div></div>
      <div class="toolbar">
        <button class="btn" id="prev" ${S.cur === 0 ? "disabled" : ""}><u>P</u>revious</button>
        <button class="btn primary" id="next"><u>N</u>ext</button>
        <span class="flagbox ${S.flags[id] ? "on" : ""}" id="flag"><span class="box"></span><span><u>F</u>lag for Review</span></span>
        ${S.practice ? `<button class="btn" id="show"><u>A</u>nswer</button>` : ""}
        <span class="spacer"></span>
        <button class="btn" id="rev">Re<u>v</u>iew</button>
        <button class="btn danger" id="end"><u>E</u>nd Exam</button>
      </div>`;
    document.getElementById("opts").onclick = e => { const o = e.target.closest(".opt"); if (o) toggle(+o.dataset.i); };
    document.querySelectorAll("#opts select").forEach(s => s.onchange = () => setRow(+s.dataset.r, s.value === "" ? null : +s.value));
    document.getElementById("prev").onclick = prev;
    document.getElementById("next").onclick = () => next(last);
    document.getElementById("flag").onclick = flag;
    document.getElementById("rev").onclick = renderReview;
    document.getElementById("end").onclick = askEnd;
    const sh = document.getElementById("show"); if (sh) sh.onclick = showAnswer;
    save();
  }

  function setRow(r, v) {
    const id = curId(), q = Q[id];
    if (S.practice && S.revealed[id]) return;
    const a = q.rows.map((_, i) => (ans(id)[i] == null ? null : ans(id)[i]));
    let cleared = false;
    if (q.unique && v != null) a.forEach((x, i) => { if (i !== r && x === v) { a[i] = null; cleared = true; } });
    a[r] = v;
    S.answers[id] = a;
    if (cleared) { toast("Each option can be used only once. The other step was cleared."); renderExam(); } else save();
  }
  function toggle(i) {
    const id = curId(), q = Q[id];
    if (isHS(q)) return;
    if (S.practice && S.revealed[id]) return;
    let sel = ans(id).slice();
    if (q.a.length === 1) sel = [i];
    else if (sel.includes(i)) sel = sel.filter(x => x !== i);
    else if (sel.length >= q.a.length) { toast(`Only ${q.a.length} answers can be selected. Deselect one first.`); return; }
    else sel.push(i);
    S.answers[id] = sel;
    renderExam();
  }
  function prev() { if (S.cur > 0) { S.cur--; renderExam(); pushState(); } }
  function next(last) {
    const id = curId(), need = needed(Q[id]);
    // Practice mode: first Next after answering shows the answer; the next click moves on.
    if (S.practice && !S.revealed[id] && given(id) > 0) { S.revealed[id] = true; renderExam(); pushState(); return; }
    if (status(id) === "inc") toast(`This question requires ${need} answers.`);
    if (last) renderReview(); else { S.cur++; renderExam(); }
    pushState();
  }
  function flag() { const id = curId(); S.flags[id] = !S.flags[id]; if (!S.flags[id]) delete S.flags[id]; renderExam(); }
  function showAnswer() { if (!S.practice) return; S.revealed[curId()] = true; renderExam(); }

  /* ---------- Review ---------- */
  function renderReview() {
    view = "review";
    const ids = S.order;
    const un = ids.filter(i => status(i) === "un").length, inc = ids.filter(i => status(i) === "inc").length, fl = ids.filter(i => S.flags[i]).length;
    const shown = ids.map((id, n) => ({ id, n })).filter(({ id }) =>
      reviewFilter === "all" || (reviewFilter === "un" && status(id) !== "ok") || (reviewFilter === "fl" && S.flags[id]));
    const stTxt = { un: ["Unanswered", "st-un"], inc: ["Incomplete", "st-inc"], ok: ["Answered", "st-ok"] };
    app.innerHTML = `
      ${topbar("Review Screen")}
      <div class="content"><div class="inner">
        <p class="qn" style="font-size:18px">Review Screen</p>
        <p class="summary">Unanswered: <b>${un}</b> &nbsp; Incomplete: <b>${inc}</b> &nbsp; Flagged: <b>${fl}</b><br>Select a question to return to it.</p>
        <div class="filters">
          ${[["all", "Review All"], ["un", "Review Unanswered / Incomplete"], ["fl", "Review Flagged"]].map(f => `<button class="btn ${reviewFilter === f[0] ? "active" : ""}" data-f="${f[0]}">${f[1]}</button>`).join("")}
        </div>
        <table class="tbl"><thead><tr><th style="width:60px">#</th><th>Question</th><th style="width:120px">Status</th><th style="width:70px">Flag</th></tr></thead>
        <tbody>${shown.map(({ id, n }) => {
          const s = status(id), t = Q[id].q.replace(/\s+/g, " ");
          return `<tr class="click" data-n="${n}"><td>${n + 1}</td><td>${esc(t.length > 110 ? t.slice(0, 110) + "…" : t)}</td><td class="${stTxt[s][1]}">${stTxt[s][0]}</td><td class="flagmark">${S.flags[id] ? "&#9873;" : ""}</td></tr>`;
        }).join("") || `<tr><td colspan="4">No questions match this filter.</td></tr>`}</tbody></table>
      </div></div>
      <div class="toolbar">
        <button class="btn" id="back">Back to Question</button>
        <span class="spacer"></span>
        <button class="btn danger" id="end"><u>E</u>nd Exam</button>
      </div>`;
    app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { reviewFilter = b.dataset.f; renderReview(); });
    app.querySelectorAll("tr.click").forEach(r => r.onclick = () => { S.cur = +r.dataset.n; renderExam(); });
    document.getElementById("back").onclick = renderExam;
    document.getElementById("end").onclick = askEnd;
    save();
  }

  /* ---------- Modal ---------- */
  function openModal(html, okLabel, cancelLabel, ok) {
    modal = { ok: ok || closeModal, cancel: closeModal };
    modalRoot.innerHTML = `<div class="overlay"><div class="dlg" role="dialog">${html}
      <div class="btns">${cancelLabel ? `<button class="btn" id="m-no">${cancelLabel}</button>` : ""}<button class="btn primary" id="m-ok">${okLabel}</button></div></div></div>`;
    document.getElementById("m-ok").onclick = () => modal && modal.ok();
    const no = document.getElementById("m-no"); if (no) no.onclick = closeModal;
    document.getElementById("m-ok").focus();
  }
  function closeModal() { modal = null; modalRoot.innerHTML = ""; }
  function askEnd() {
    if (!S || S.finished) return;
    const un = S.order.filter(i => status(i) !== "ok").length, fl = Object.keys(S.flags).length;
    openModal(`<h3>End Exam</h3><p>${un ? `You have <b>${un}</b> unanswered or incomplete question${un > 1 ? "s" : ""}. ` : ""}${fl ? `<b>${fl}</b> question${fl > 1 ? "s are" : " is"} flagged for review. ` : ""}</p><p>Are you sure you want to end the exam? You will not be able to return to it.</p>`,
      "<u>Y</u>es, End Exam", "<u>N</u>o, Go Back", finish);
  }
  function openHelp() { openModal(`<h3>Keyboard Shortcuts</h3>${shortcutsTable()}`, "Close"); }

  /* ---------- Results ---------- */
  function finish() {
    closeModal();
    S.finished = true; clear(); clearRemote();
    renderResults();
  }
  function score() {
    const correct = S.order.filter(isRight).length;
    const total = S.order.length;
    return { correct, total, scaled: Math.round(100 + 900 * correct / total) };
  }
  function renderResults() {
    view = "results";
    const sc = score(), pass = sc.scaled >= 700;
    const items = S.order.map((id, n) => ({ id, n, ok: isRight(id) })).filter(x => resultFilter === "all" || !x.ok);
    const fmtA = a => a.length ? a.slice().sort().map(i => L[i]).join(", ") : "none";
    app.innerHTML = `
      <div class="topbar"><span class="title">AWS Certified AI Practitioner (AIF-C01)</span><span>Exam Results</span></div>
      <div class="content"><div class="inner">
        <div class="result-banner ${pass ? "pass" : "fail"}">
          <h1>${pass ? "PASS" : "FAIL"} &nbsp; Scaled score: ${sc.scaled} / 1000</h1>
          <div>${sc.correct} of ${sc.total} correct (${Math.round(100 * sc.correct / sc.total)}%). Passing score: 700.</div>
        </div>
        <div class="filters">
          <button class="btn ${resultFilter === "all" ? "active" : ""}" data-f="all">All questions</button>
          <button class="btn ${resultFilter === "wrong" ? "active" : ""}" data-f="wrong">Incorrect only</button>
          <button class="btn primary" id="again">New Exam</button>
        </div>
        ${items.map(({ id, n, ok }) => `
          <details class="rq"><summary><b style="color:${ok ? "#1c6b2e" : "#a12a2a"}">${ok ? "&#10003;" : "&#10007;"}</b> ${n + 1}. ${esc(Q[id].q.replace(/\s+/g, " ").slice(0, 120))}${Q[id].q.length > 120 ? "…" : ""}</summary>
            <div class="body">
              ${Q[id].cs ? `<p class="cs-text"><i>${esc(CS[Q[id].cs])}</i></p>` : ""}
              <p class="qtext">${esc(Q[id].q)}</p>
              ${isHS(Q[id]) ? "" : Q[id].o.map((t, i) => `<div class="opt ${Q[id].a.includes(i) ? "ok" : ans(id).includes(i) ? "bad" : ""}" style="cursor:default"><span class="key">${L[i]}.</span><span>${esc(t)}${ans(id).includes(i) ? " <b>(your answer)</b>" : ""}</span></div>`).join("")}
              <div class="explain"><b>${isHS(Q[id]) ? Q[id].rows.map((r, i) => `${esc(r)}: you chose ${ans(id)[i] == null ? "none" : esc(Q[id].o[ans(id)[i]])}, correct is ${esc(Q[id].o[Q[id].a[i]])}`).join("<br>") : `Your answer: ${fmtA(ans(id))} &nbsp; Correct: ${fmtA(Q[id].a)}`}</b>${esc(Q[id].e)}</div>
            </div></details>`).join("") || "<p>No incorrect answers.</p>"}
      </div></div>`;
    app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { resultFilter = b.dataset.f; renderResults(); });
    document.getElementById("again").onclick = () => { S = null; renderStart(); };
  }

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", e => {
    if (modal) {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { if (e.key === "Escape") closeModal(); return; }
      if (e.key === "Escape") { e.preventDefault(); closeModal(); }
      else if (!e.altKey && !e.ctrlKey && !e.metaKey) {
        const k = e.key.toLowerCase();
        if (k === "y" && document.getElementById("m-no")) { e.preventDefault(); modal.ok(); }
        else if (k === "n" && document.getElementById("m-no")) { e.preventDefault(); closeModal(); }
      }
      return;
    }
    if (e.ctrlKey || e.metaKey) return;
    const inExam = view === "exam", inReview = view === "review";
    if (e.altKey) {
      if (e.code === "KeyH") { e.preventDefault(); return openHelp(); }
      if (!(inExam || inReview)) return;
      const act = {
        KeyN: () => inExam ? next(S.cur === S.order.length - 1) : null,
        KeyP: () => inExam ? prev() : null,
        KeyF: () => inExam ? flag() : null,
        KeyV: () => renderReview(),
        KeyE: askEnd,
        KeyA: () => inExam ? showAnswer() : null
      }[e.code];
      if (act) { e.preventDefault(); act(); }
      return;
    }
    if (inExam) {
      const a = document.activeElement;
      if (a && a.tagName === "SELECT") return;
      if ((e.key === " " || e.key === "Enter") && a && a.classList.contains("opt")) { e.preventDefault(); toggle(+a.dataset.i); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); next(S.cur === S.order.length - 1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); return; }
      const idx = L.indexOf(e.key.toUpperCase());
      const num = "1234567".indexOf(e.key);
      const i = e.key.length === 1 ? (idx >= 0 ? idx : num) : -1;
      if (i >= 0 && !isHS(Q[curId()]) && i < Q[curId()].o.length) { e.preventDefault(); toggle(i); }
    } else if (inReview && e.key === "Escape") { renderExam(); }
  });

  window.addEventListener("beforeunload", () => { if (S && !S.finished) save(); });

  renderStart();
})();

