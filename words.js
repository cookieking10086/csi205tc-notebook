"use strict";
function countWords(text) {
  const counts = new Map();
  for (const token of text.match(/[a-z]+/gi) || []) {
    const key = token.toLowerCase();
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "en"));
}
if (typeof document !== "undefined") {
  document.getElementById("counter").addEventListener("submit", event => {
    event.preventDefault();
    const entries = countWords(document.getElementById("passage").value);
    document.getElementById("counts").textContent =
      entries.length ? entries.map(([word, count]) => word + " × " + count).join(" · ") : "No words found.";
  });
}
if (typeof module !== "undefined" && module.exports) module.exports = { countWords };
