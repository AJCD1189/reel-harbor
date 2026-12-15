"use strict";
const $ = (s) => document.querySelector(s);
const root = $("#workspace");
const key = "aj.v1.reel-harbor";
const escapeHTML = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
let toast;
function notify(text) {
  $("#notice").textContent = text;
  clearTimeout(toast);
  toast = setTimeout(() => ($("#notice").textContent = ""), 3200);
}
function load(defaults) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaults;
  } catch {
    return defaults;
  }
}
function save(value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    notify("Browser storage is full or disabled. Changes are temporary.");
  }
}
const usd = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const tabs = (items, active) =>
  items
    .map(
      (v, i) =>
        `<button type="button" data-tab="${i}" aria-pressed="${active === i}">${escapeHTML(v)}</button>`,
    )
    .join("");
function artwork(content, background = "var(--tint)") {
  return `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="360" height="240" fill="${background}"/>${content}</svg>`;
}

const movies = [
  [
    "The Far Pier",
    "Drama",
    97,
    "A boat builder faces a final summer at the harbor.",
  ],
  [
    "Gold Signal",
    "Mystery",
    112,
    "A radio host receives tomorrow’s forecast a year early.",
  ],
  [
    "Small Hours",
    "Comedy",
    86,
    "Two bakers race to deliver a wedding cake by dawn.",
  ],
  [
    "The Long Tide",
    "Drama",
    104,
    "A violinist returns to the island she left at sixteen.",
  ],
  [
    "Station Nine",
    "Mystery",
    101,
    "The last passenger disappears at a station missing from the map.",
  ],
  [
    "Room for Two",
    "Comedy",
    95,
    "A city apartment is double-booked during a music festival.",
  ],
];
let picks = load([]),
  group = 0;
const groups = ["All", "Drama", "Mystery", "Comedy", "My list"];
function render() {
  const duration = picks.reduce((a, n) => a + movies[n][2], 0);
  root.innerHTML = `<div class="row"><div class="tools">${tabs(groups, group)}</div><small>${duration} min saved</small></div><div class="grid">${
    movies
      .map(([name, genre, min, synopsis], i) => {
        if (group === 4 ? !picks.includes(i) : group && groups[group] !== genre)
          return "";
        const color = [
          "#e47d50",
          "#dbb546",
          "#ae93ce",
          "#5badd0",
          "#db5566",
          "#8cbd80",
        ][i];
        const poster = artwork(
          `<circle cx="${105 + 28 * i}" cy="100" r="75" fill="#ffe5ad"/><path d="M0 202L${63 + i * 43} 30 360 195V240H0Z" fill="#232c47"/><path d="M0 210L260 ${77 + i * 20} 360 184V240H0Z" fill="#111728"/><text x="22" y="212" font-family="monospace" font-size="26" fill="white">0${i + 1} / ${genre}</text>`,
          color,
        );
        return `<article>${poster}<small>${min} minutes</small><h3>${name}</h3><details><summary>Synopsis</summary><p>${synopsis}</p></details><button data-movie="${i}" aria-pressed="${picks.includes(i)}">${picks.includes(i) ? "Remove from list" : "+ Watchlist"}</button></article>`;
      })
      .join("") || "Save a film to start your watchlist."
  }</div>`;
}
root.onclick = (e) => {
  const d = e.target.dataset;
  if (d.tab !== undefined) group = +d.tab;
  else if (d.movie !== undefined) {
    let n = +d.movie;
    picks = picks.includes(n) ? picks.filter((x) => x !== n) : [...picks, n];
    save(picks);
  } else return;
  render();
};
render();
