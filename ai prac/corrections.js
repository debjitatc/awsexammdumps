// Optional corrections/overrides for AIF-C01 questions. Loaded LAST (keep it last in load.js).
// Each entry finds one question by the start of its text (m), then overrides the answer letters (a) and/or the explanation (e).
(function () {
  const norm = s => s.replace(/\s+/g, " ").trim();
  const C = [
    // Add AIF-C01 overrides here if needed:
    // { m: "Question stem prefix...", a: "B", e: "Updated explanation..." }
  ];

  let bad = [];
  C.forEach(c => {
    const hits = window.QUESTIONS.filter(q => norm(q.q).startsWith(norm(c.m)));
    if (hits.length !== 1) { bad.push(hits.length + " match(es) for: " + c.m.slice(0, 50)); return; }
    const q = hits[0];
    if (c.a) q.a = [...c.a].map(ch => ch.charCodeAt(0) - 65);
    if (c.e) q.e = c.e;
    q.fixed = true;
  });
  window.CORRECTION_ERRORS = bad;
  if (bad.length && window.console) console.warn("corrections.js: unmatched entries", bad);
})();
