// Lists the question files in load order. Add each new practice set BEFORE corrections.js (it must stay last).
// One place for index.html and imp.html.
["questions.js", "prac1.js", "prac2.js", "prac3.js", "prac4.js", "prac5.js", "prac6.js", "corrections.js"].forEach(f => document.write('<script src="' + f + '"><\/script>'));
