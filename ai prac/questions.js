// Question bank bootstrapper for AWS Certified AI Practitioner (AIF-C01).
// Each practice set (prac1..prac6) is kept distinct in window.PRACTICE_SETS and tagged with q.set.
// Cross-set similarity (>= 0.8) is also tracked in q.seen / q.src for imp.html WITHOUT dropping questions from their own set.
window.CASE_STUDIES = {};
window.QUESTIONS = [];
window.PRACTICE_SETS = [];

(function () {
  const tok = q => new Set((q.q + " " + q.o.join(" ") + " " + (q.rows || []).join(" ")).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(Boolean));
  const sim = (a, b) => { let i = 0; a.forEach(x => { if (b.has(x)) i++; }); return i / (a.size + b.size - i); };

  window.addPracticeSet = function (setId, label, arr) {
    window.PRACTICE_SETS.push({ id: setId, label: label, count: arr.length });
    arr.forEach(n => {
      const t = tok(n);
      const matches = window.QUESTIONS.filter(q => sim(q._t, t) >= 0.8);
      n.set = setId;
      n.setLabel = label;
      n._t = t;
      if (matches.length) {
        const srcs = [...new Set([...matches[0].src, label])];
        matches.forEach(m => { m.seen = srcs.length; m.src = srcs; });
        n.src = srcs;
        n.seen = srcs.length;
      } else {
        n.src = [label];
        n.seen = 1;
      }
      window.QUESTIONS.push(n);
    });
  };
})();
