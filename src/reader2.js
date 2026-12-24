/* Marginalia 2.0 – local reading edition. */
const anthology = ANTHOLOGY_DATA;
const firstLine = (t) =>
  norm(t.split("\n").find((x) => x.trim()) || "").replace(/[^a-z]/g, "");
const verseKeys = new Set(curatedPoems.map((p) => firstLine(p.text)));
for (const [title, author, text] of anthology) {
  const key = firstLine(text);
  if (!key || verseKeys.has(key)) continue;
  verseKeys.add(key);
  curatedPoems.push({
    id: "cabinet-" + stableHash(author + title),
    title,
    author,
    text,
    theme: "Anthology",
    meaning: "",
    source:
      "https://poetrydb.org/author/" +
      encodeURIComponent(author) +
      "/title/" +
      encodeURIComponent(title),
  });
}
Object.assign(themes, {
  archive: "Frontier",
  oxblood: "Red Press",
  conservatory: "Herbarium",
  nocturne: "Moonrise",
  manuscript: "Folio",
});
const sceneArt = {
  archive:
    "M0 83L42 52L62 64L106 21L140 55L161 42L210 82M56 70L106 21L94 50L108 42L124 55L116 38M0 87Q67 54 150 82T220 75M5 94Q85 71 120 90M40 96Q90 84 102 93",
  oxblood:
    "M12 86H194M24 80L24 58L48 46V59L73 45V59L97 45V80ZM106 80L112 21H119L125 80M134 80L139 37H146L151 80M161 80V53L192 40V80M36 66V73M46 66V73M57 66V73M68 66V73M79 66V73M118 16Q102 7 73 18T11 11M148 31Q124 20 167 15T195 6",
  conservatory:
    "M20 91Q134 78 173 13M67 81Q30 86 27 49Q58 57 67 81M89 73Q55 54 67 26Q96 49 89 73M110 60Q92 29 113 9Q126 38 110 60M130 51Q160 40 188 55Q154 71 130 51M91 73Q123 68 145 91Q107 99 91 73M143 43Q142 13 178 9Q173 32 143 43M67 81L36 60M89 73L71 39M110 60L113 23M130 51L174 54M91 73L134 87",
  nocturne:
    "M104 13A31 31 0 1 0 145 49A34 34 0 0 1 104 13M25 83Q77 62 145 78T210 75M42 89H175M76 95H126M31 28H49M40 19V37M155 24H165M160 19V29M181 57H195M188 50V64M64 50H74M69 45V55",
  manuscript:
    "M48 87Q120 40 185 13Q180 50 148 55L156 43L137 61L105 70L112 59L90 72L63 78M72 71Q87 13 185 13M92 57L106 32M117 45L135 23M34 90H157Q185 90 178 79Q172 73 169 83",
};
function plate(k) {
  let lines = "";
  if (k === "archive")
    for (let x of [12, 28, 36, 171, 186, 199]) {
      let y = (x % 21) + 22;
      lines +=
        '<path d="M' +
        x +
        " 91V" +
        y +
        'l-9 32 6-3-10 19 12-6 14 7-11-22 6 4-8-31" fill="currentColor"/>';
    }
  if (k === "nocturne")
    for (let j = 1; j < 25; j++)
      lines +=
        '<circle cx="' +
        ((j * 37) % 207) +
        '" cy="' +
        ((j * j * 7) % 72) +
        '" r=".7" fill="currentColor"/>';
  return (
    '<svg viewBox="0 0 210 102" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.45"><path d="' +
    sceneArt[k] +
    '"/>' +
    lines +
    "</svg>"
  );
}
const glyphs = [
  "M4 4H20V20H4ZM8 8H16M8 12H16M8 16H12",
  "M3 3H8V21H3ZM9 3H13V21H9ZM14 5L18 4L22 19L18 20Z",
  "M3 20L18 5M6 17Q4 5 21 3Q19 17 6 17M9 14L9 9M13 11H17",
  "M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21",
];
navDraw = function () {
  nav.innerHTML = navItems
    .map(([id, _, label], i) =>
      btn(
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><path d="' +
          glyphs[i] +
          '"/></svg>' +
          label,
        "go('" + id + "')",
        page === id ||
          (i === 3 && ["verse", "poem"].includes(page)) ||
          (i === 2 && page === "word")
          ? "active"
          : "",
      ),
    )
    .join("");
};
function exactCached(q) {
  const d = state.dictionaryEntries?.[q];
  return d?.senses?.length && dictionaryKey(d.word) === q ? d : null;
}
wnGuesses = function (q) {
  const known={flew:"fly",flown:"fly",wrote:"write",written:"write",men:"man",women:"woman",children:"child",teeth:"tooth",feet:"foot",went:"go",bought:"buy",ran:"run",thought:"think",brought:"bring",spoke:"speak",spoken:"speak",told:"tell",gave:"give",given:"give",drove:"drive",driven:"drive",held:"hold",took:"take",taken:"take",said:"say",saw:"see",seen:"see",stood:"stand",knew:"know",known:"know",began:"begin",begun:"begin",sat:"sit",came:"come"};if(Object.hasOwn(known,q))return [known[q]];const stem = q.replace(/(ing|ed)$/, "");
  let a =
    stem !== q
      ? [stem, stem + "e", /([^aeiou])\1$/.test(stem) ? stem.slice(0, -1) : ""]
      : [];
  if (/(ies|ied)$/.test(q)) a.push(q.slice(0, -3) + "y");
  if (/(?:sh|ch|s|x|z|o)es$/.test(q)) a.push(q.slice(0, -2));
  if (/[^s]s$/.test(q)) a.push(q.slice(0, -1));
  return a.filter((x) => x.length >= 3);
};
const spread = () =>
  (state.edition2 ??= {
    sessions: [],
    cast: {},
    learn: [],
    read: [],
    banned: [],
    news: [],
    hidden: [],
  });
function dialog2(title, html) {
  modal.innerHTML =
    "<div class=line><h2>" +
    esc(title) +
    "</h2>" +
    btn("Close", "modal.close()", "quiet") +
    "</div>" +
    html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function localDay() {
  let d = new Date();
  return Math.floor(
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000,
  );
}
const deck = [
  [
    "Landing",
    "Emma Donoghue",
    2007,
    "A long-distance romance between two women who want quite different lives.",
  ],
  [
    "Our Wives Under the Sea",
    "Julia Armfield",
    2022,
    "For the evening when you want a love story that doubles as a haunting.",
  ],
  [
    "The Safekeep",
    "Yael van der Wouden",
    2024,
    "Desire, suspicion and the history of a house in the Netherlands.",
  ],
  [
    "Fingersmith",
    "Sarah Waters",
    2002,
    "A Victorian con, two women and a very good reason to distrust a narrator.",
  ],
  [
    "Butter",
    "Asako Yuzuki",
    2017,
    "Crime, appetite and the judgements made about women who enjoy food.",
  ],
  [
    "The Ministry of Utmost Happiness",
    "Arundhati Roy",
    2017,
    "A sprawling novel of unlikely kinship and political violence.",
  ],
  [
    "The Seven Moons of Maali Almeida",
    "Shehan Karunatilaka",
    2022,
    "A ghost investigates his death in Sri Lanka.",
  ],
  [
    "Time Is a Mother",
    "Ocean Vuong",
    2022,
    "Poems about loss and the ordinary objects grief leaves behind.",
  ],
  [
    "When I Hit You",
    "Meena Kandasamy",
    2017,
    "A writer wrests control of the story of her marriage. Includes domestic abuse.",
  ],
  [
    "The Paying Guests",
    "Sarah Waters",
    2014,
    "A household in financial trouble, a new lodger and a dangerous intimacy.",
  ],
  [
    "Last Night at the Telegraph Club",
    "Malinda Lo",
    2021,
    "First love in a lesbian bar in 1950s San Francisco.",
  ],
  [
    "The Vegetarian",
    "Han Kang",
    2007,
    "A refusal at the dinner table unsettles an entire family.",
  ],
  [
    "The Dream Hotel",
    "Laila Lalami",
    2025,
    "A woman is detained for what an algorithm predicts from her dreams.",
  ],
  [
    "The Book of Disappearance",
    "Ibtisam Azem",
    2014,
    "What remains of a city when its Palestinian residents disappear?",
  ],
  [
    "The Argonauts",
    "Maggie Nelson",
    2015,
    "An intimate conversation between queer theory and family life.",
  ],
];
function picks() {
  const z = spread(),
    list = [
      ...z.news,
      ...deck,
      ...books.map((b) => [b[4], b[3], null, b[1] + " · " + b[5]]),
    ],
    seen = new Set();
  return list.filter(([t, a]) => {
    let k = norm(t);
    if (
      seen.has(k) ||
      z.hidden.includes(k) ||
      z.banned.includes(norm(a)) ||
      /\borwell\b/i.test(a)
    )
      return false;
    seen.add(k);
    return true;
  });
}
let currentPick,
  rotation = 0;
function recommend() {
  let pool = picks(),
    newer = pool.filter((r) => r[2] >= 2000),
    z = spread(),
    recent = z.recent || [],
    fresh = pool.filter((r) => !recent.includes(r[0])),
    modern = newer.filter((r) => !recent.includes(r[0]));
  let source =
    (day + rotation) % 3 !== 0 && modern.length
      ? modern
      : fresh.length
        ? fresh
        : pool;
  currentPick =
    (!rotation &&
      z.pickDay === day &&
      pool.find((x) => x[0] === z.pickTitle)) ||
    source[(day + rotation * 17) % source.length];
  const el = $("#pick2");
  if (!currentPick) {
    el.innerHTML = "No recommendations available.";
    return;
  }
  let [t, a, y, h] = currentPick;
  if (!rotation) {
    z.pickDay = day;
    z.pickTitle = t;
  }
  z.recent = [t, ...recent.filter((x) => x !== t)].slice(0, 12);
  persist();
  el.innerHTML =
    "<small class=overline>From the shelves" +
    (y ? " · " + y : "") +
    "</small><h2>" +
    esc(t) +
    "</h2><i>" +
    esc(a) +
    "</i><p>" +
    esc(h) +
    "</p><div class=actions>" +
    btn("Keep", "keepPick()") +
    btn("Another", "rotation++;recommend()", "quiet") +
    btn("Less like this", "pickOptions()", "quiet") +
    "</div>";
}
function pickOptions() {
  dialog2(
    currentPick[0],
    btn(
      "Hide title",
      "spread().hidden.push(norm(currentPick[0]));modal.close();rotation++;recommend()",
    ) +
      btn(
        "Exclude this author",
        "spread().banned.push(norm(currentPick[1]));modal.close();rotation++;recommend()",
      ),
  );
}
function keepPick() {
  let [title, author, year, text] = currentPick;
  let h = {
    kind: "books",
    title,
    author,
    year,
    text,
    source: "Reading list",
    key: stableHash(title + author),
  };
  if (!isKept(h)) {
    state.librarianSaved ??= [];
    state.librarianSaved.unshift(h);
    persist();
  }
  notice("In your commonplace book");
}
const oldHome2 = home;
home = function () {
  oldHome2();
  let top = $(".edition-top");
  top.innerHTML =
    "<div><small class=overline>" +
    esc(editorialDate()) +
    "</small><h1>" +
    themes[state.interfaceTheme] +
    "</h1>" +
    btn("Reading journal →", "journal()", "quiet") +
    "</div>" +
    plate(state.interfaceTheme);
  let word = $(".hero-word"),
    verse = $(".poetry-feature"),
    grid = $(".journal-grid");
  grid.prepend(word);
  verse.querySelector(".overline").textContent = "A little verse";
  verse.querySelector(".primary").textContent = "Read poem →";
  let pass = $("#passageWell").closest("section"),
    moodsBox = $(".moods").closest("section");
  grid.insertAdjacentHTML(
    "afterend",
    "<section id=pick2 class=quiet-panel></section><details class=extras><summary>More from your shelves</summary></details>",
  );
  $(".extras").append(moodsBox, pass);
  recommend();
  const note = state.savedPassages?.[day % state.savedPassages.length];
  if (note?.text)
    $("#pick2").insertAdjacentHTML(
      "afterend",
      "<section class=quiet-panel><small class=overline>From your margins</small><blockquote>" +
        esc(note.text.slice(0, 300)) +
        "</blockquote>" +
        esc(note.title || "") +
        "</section>",
    );
  refreshDue();
};

let activeSession = null,
  lastAction = 0,
  lastTick = 0,
  backPages = [],
  castPages = [];
function minutes(ms) {
  return ms < 60000
    ? Math.floor(ms / 1000) + " sec"
    : Math.floor(ms / 60000) + " min";
}
function pulse() {
  const t = Date.now();
  if (
    activeSession &&
    page === "reader" &&
    !document.hidden &&
    lastTick &&
    t - lastAction < 100000 &&
    t - lastTick < 15000
  )
    activeSession.ms += Math.max(0, t - lastTick);
  lastTick = t;
}
function saveSession() {
  if (!activeSession) return;
  const z = spread();
  z.sessions = [
    { ...activeSession },
    ...z.sessions.filter((s) => s.start !== activeSession.start),
  ].slice(0, 500);
  persist();
}
function enterSession() {
  if (activeSession?.id === selectedBook.id) return;
  let t = Date.now();
  backPages = [];
  lastAction = lastTick = t;
  activeSession = {
    id: selectedBook.id,
    start: t,
    day: localDay(),
    title: selectedBook.title,
    from: readerPage,
    to: readerPage,
    turns: 0,
    ms: 0,
    lookups: 0,
    marks: 0,
  };
}
function sessionCard(s) {
  return (
    "<section class=quiet-panel><small class=overline>" +
    esc(new Date(s.start).toLocaleDateString("en-GB")) +
    "</small><h3>" +
    esc(s.title) +
    "</h3><p>" +
    minutes(s.ms) +
    " active · p. " +
    s.from +
    " → " +
    s.to +
    "</p><p class=muted>" +
    s.turns +
    " forward turns · " +
    s.lookups +
    " lookups · " +
    s.marks +
    " highlights</p></section>"
  );
}
function finishSession() {
  if (!activeSession) return;
  let s = activeSession;
  activeSession = null;
  if (s.ms < 5000 && !s.turns && !s.marks && !s.lookups) return;
  activeSession = s;
  saveSession();
  activeSession = null;
  if (!state.quietClose)
    dialog2(
      "Your reading session",
      sessionCard(s) + btn("Reading journal", "journal()"),
    );
}
function journal() {
  saveSession();
  let a = spread().sessions,
    sum = (b) => b.reduce((s, x) => s + x.ms, 0),
    d = localDay(),
    today = a.filter((s) => s.day === d);
  dialog2(
    "Reading journal",
    "<p>" +
      minutes(sum(today)) +
      " today · " +
      minutes(sum(a.filter((s) => d - s.day < 7))) +
      " this week</p><p>" +
      new Set(a.map((s) => s.day)).size +
      " reading days · " +
      a.reduce((v, s) => v + s.lookups, 0) +
      " lookups · " +
      state.savedWords.length +
      " saved words</p><p class=muted>Last 500 sessions. Time pauses in the background and after 100 seconds without interaction. Page jumps are excluded from forward turns.</p>" +
      a.slice(0, 30).map(sessionCard).join(""),
  );
}
window.addEventListener('popstate',()=>{if(activeSession&&page!=='reader'){pulse();finishSession()}})
const prevGo2 = go;
go = function (p) {
  let leaving = page === "reader" && p !== "reader";
  if (leaving) pulse();
  prevGo2(p);
  if (leaving) finishSession();
};
for (const ev of ["pointerdown", "scroll", "keydown", "touchstart"])
  window.addEventListener(
    ev,
    () => {
      pulse();
      lastAction = Date.now();
    },
    { passive: true },
  );
setInterval(() => {
  pulse();
  if (activeSession && page !== "reader") finishSession();
  if (localDay() !== day && page === "today" && !modal.open) {
    now = new Date();
    day = localDay();
    rotation = wordOffset = 0;
    draw();
  }
}, 4000);
setInterval(() => {
  if (activeSession && !document.hidden) saveSession();
}, 30000);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) saveSession();
  lastTick = lastAction = Date.now();
});
window.addEventListener("pagehide", saveSession);
const oldJump2 = jumpPage,
  oldReader2 = reader,
  oldLookup2 = lookupHistory,
  oldMark2 = saveHighlight;
lookupHistory = function (q) {
  if (activeSession) activeSession.lookups++;
  oldLookup2(q);
};
saveHighlight = function (s) {
  let n = progress(selectedBook.id).highlights?.length || 0;
  oldMark2(s);
  if (activeSession && (progress(selectedBook.id).highlights?.length || 0) > n)
    activeSession.marks++;
};
jumpPage = function (n, returning = false) {
  if (!Number.isFinite(n)) return;
  let target = Math.min(totalPages, Math.max(1, Math.round(n)));
  if (!returning && Math.abs(readerPage - target) > 1)
    backPages.push(readerPage);
  if (activeSession) {
    activeSession.to = target;
    if (target === readerPage + 1 && !returning) activeSession.turns++;
  }

  window.getSelection()?.removeAllRanges();
  oldJump2(target);
};
function chapter2() {
  let c = currentChapters.filter((x) => x.page <= readerPage).at(-1);
  let end =
    (currentChapters.find((x) => x.page > readerPage)?.page || totalPages + 1) -
    1;
  let pct = Math.round((readerPage / totalPages) * 100);
  let sample = spread()
      .sessions.filter(
        (x) => x.id === selectedBook.id && x.start !== activeSession?.start,
      )
      .concat(activeSession || []),
    turns = sample.reduce((n, s) => n + s.turns, 0),
    time = sample.reduce((n, s) => n + s.ms, 0);
  let rate = turns >= 3 && time >= 30000 ? time / turns : 0;
  return (
    "<div class=chapter2><div class=line><span>" +
    pct +
    "% of book</span><span>" +
    (rate
      ? "~" +
        Math.ceil((rate * (totalPages - readerPage)) / 60000) +
        " min left"
      : "p. " + readerPage + " / " + totalPages) +
    "</span></div>" +
    (c
      ? "<div class=line><span>" +
        esc(c.title) +
        " · " +
        Math.round(((readerPage - c.page + 1) / (end - c.page + 1)) * 100) +
        "%</span><span>" +
        (end - readerPage) +
        " pp left" +
        (rate
          ? " · ~" + Math.ceil((rate * (end - readerPage)) / 60000) + " min"
          : "") +
        '</span></div><progress value="' +
        (readerPage - c.page + 1) +
        '" max="' +
        (end - c.page + 1) +
        '"></progress>'
      : "") +
    "</div>"
  );
}
reader = function () {
  oldReader2();
  if (!$(".reader-head") || !selectedBook) return;
  enterSession();
  $(".reader-head .topnav").insertAdjacentHTML(
    "beforeend",
    btn("Characters", "castCard()") +
      btn("All highlights", "marginIndex()") +
      btn("Journal", "journal()") +
      btn("Navigation", "navPrefs()"),
  );
  const foot = $(".readerfoot");
  foot.insertAdjacentHTML(
    "beforebegin",
    chapter2() +
      (backPages.length
        ? btn(
            "↶ Return to p. " + backPages.at(-1),
            "jumpPage(backPages.pop(),true)",
            "quiet",
          )
        : ""),
  );
  let old = $(".reader-body p.muted");
  if (old?.textContent.startsWith("Page ")) old.hidden = true;
};
function navPrefs() {
  dialog2(
    "Navigation",
    [
      ["noSwipe", "Disable swipe-to-turn"],
      ["vibrate", "Light vibration on page turn if supported"],
      ["quietClose", "Skip session summary on exit"],
    ]
      .map(
        ([k, l]) =>
          '<p><label><input type=checkbox style="width:auto" ' +
          (state[k] ? "checked" : "") +
          ' onchange="state.' +
          k +
          '=this.checked;persist()"> ' +
          l +
          "</label></p>",
      )
      .join(""),
  );
}
function marginIndex() {
  const p = progress(selectedBook.id);
  dialog2(
    "In the margins",
    btn("Export Markdown", "exportMarks()") +
      (p.highlights || [])
        .slice()
        .sort((a, b) => a.page - b.page)
        .map(
          (h) =>
            "<section class=quiet-panel>" +
            btn(
              "Page " + h.page,
              "modal.close();jumpPage(" + Number(h.page) + ")",
              "quiet",
            ) +
            "<blockquote>" +
            esc(h.text) +
            "</blockquote>" +
            esc(h.note) +
            "</section>",
        )
        .join(""),
  );
}
function exportMarks() {
  const p = progress(selectedBook.id);
  let t = [
    "# " + selectedBook.title,
    ...(p.highlights || []).map(
      (h) =>
        "## Page " +
        h.page +
        "\n\n> " +
        h.text.replaceAll("\n", "\n> ") +
        "\n\n" +
        (h.note || ""),
    ),
    ...Object.entries(p.notes || {}).map(
      ([n, v]) => "## Page " + n + "\n\n" + v,
    ),
    ...Object.entries(p.people || {}).map(([n, v]) => "## " + n + "\n\n" + v),
  ].join("\n\n");
  download(new Blob([t], { type: "text/markdown" }), "Marginalia-notes.md");
}
const oldEditor2 = openHighlightEditor,
  oldPaint2 = paintHighlights,
  oldEditNote2 = editHighlightNote;
const inks = ["Honey", "Rose", "Sage", "Violet", "Sky"];
openHighlightEditor = function (a, b) {
  oldEditor2(a, b);
  modal.querySelectorAll("textarea[id^=highlightNote]").forEach((el) => {
    let i = Number(el.id.slice(13));
    el.insertAdjacentHTML(
      "beforebegin",
      '<label>Ink <select id="ink' +
        i +
        '">' +
        inks
          .map(
            (k, n) =>
              '<option value="' +
              n +
              '" ' +
              (n === progress(selectedBook.id).highlights[i].ink
                ? "selected"
                : "") +
              ">" +
              k +
              "</option>",
          )
          .join("") +
        "</select></label>",
    );
  });
};
editHighlightNote = function (i) {
  let h = progress(selectedBook.id).highlights[i];
  h.ink = Number($("#ink" + i)?.value || 0);
  oldEditNote2(i);
  paintHighlights();
};
paintHighlights = function () {
  oldPaint2();
  if (!selectedBook) return;
  for (let m of document.querySelectorAll("mark.reader-highlight")) {
    let h = progress(selectedBook.id).highlights?.find(
      (x) =>
        x.page === readerPage &&
        x.start <= +m.dataset.start &&
        x.start + x.text.length > +m.dataset.start,
    );
    m.style.setProperty(
      "background",
      ["#f2d287", "#efb7bb", "#bfdbac", "#d5bfe9", "#b1d8ef"][h?.ink || 0],
      "important",
    );
    m.style.setProperty("color", "#1b1720", "important");
  }
};
async function castCard(name = "") {
  const b = selectedBook,
    id = b.id,
    n = readerPage,
    p = progress(id);
  let pages = b.kind === "pdf" ? (await getIndex(id))?.pages : textPages;
  if (page !== "reader" || selectedBook !== b || readerPage !== n) return;
  castPages = (pages || []).slice(0, n);
  const counts = new Map(),
    stop = new Set(
      "The This Their And They His Her For She That Then But When What Why You From Not With Are All Had There Was Would Should Book Chapter Him Who Did Could After Into Have Before How".split(
        " ",
      ),
    );
  for (const x of castPages)
    for (const [v] of String(x).matchAll(/\b[A-Z][a-z]{2,20}\b/g))
      if (!stop.has(v)) counts.set(v, (counts.get(v) || 0) + 1);
  let names = [
    ...new Set([
      ...Object.keys(p.people || {}),
      ...[...counts]
        .filter((x) => x[1] > 1)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
        .map((x) => x[0]),
    ]),
  ];
  dialog2(
    "Characters",
    "<p class=muted>Suggestions from repeated capitals through page " +
      n +
      '. Confirm names yourself. Separate aliases with commas.</p><input id=person placeholder="Dickie, Richard Greenleaf" maxlength=110 value="' +
      esc(name.slice(0, 110)) +
      '">' +
      btn("Find mentions", "personView()") +
      "<div class=actions>" +
      names
        .map(
          (x) =>
            '<button class=quiet data-name="' +
            esc(x) +
            '" onclick="personView(this.dataset.name)">' +
            esc(x) +
            "</button>",
        )
        .join("") +
      "</div><div id=personInfo></div>",
  );
  if (name) personView();
}
function personView(name) {
  let k = (name || $("#person").value).trim();
  if (!k || !/[\p{L}]/u.test(k)) return;
  $("#person").value = k;
  const names = k
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  let re = new RegExp(
      "(?<![\\p{L}])(?:" + names.join("|") + ")(?![\\p{L}])",
      "giu",
    ),
    hits = [],
    count = 0;
  castPages.forEach((t, i) => {
    let a = [...String(t).matchAll(re)];
    if (a.length) {
      count += a.length;
      hits.push({ n: i + 1, t: contextSentence(String(t), a[0].index) });
    }
  });
  const p = progress(selectedBook.id);
  $("#personInfo").innerHTML =
    "<h3>" +
    esc(k) +
    "</h3><p>" +
    count +
    ' mentions through this page</p><textarea id=characterNote placeholder="Relationships, suspicions, impressions…" rows=3>' +
    esc(Object.hasOwn(p.people || {}, k) ? p.people[k] : "") +
    "</textarea>" +
    btn("Save character", "savePerson()") +
    [...new Set([hits[0], ...hits.slice(-4)])]
      .filter(Boolean)
      .map(
        (o) =>
          "<blockquote>" +
          esc(o.t) +
          "</blockquote>" +
          btn("Page " + o.n, "modal.close();jumpPage(" + o.n + ")", "quiet"),
      )
      .join("");
  $("#characterNote").dataset.name = k;
}
function savePerson() {
  let el = $("#characterNote"),
    p = progress(selectedBook.id);
  updateProgress(selectedBook.id, {
    people: { ...p.people, [el.dataset.name]: el.value },
  });
  notice("Character saved");
}

const oldWord2 = wordDetail,
  oldLex2 = showWords,
  oldKeep2 = notebook,
  oldSet2 = settings;
function learnWord() {
  let a = spread().learn,
    k = currentWord.toLowerCase();
  if (a.includes(k)) a.splice(a.indexOf(k), 1);
  else a.push(k);
  persist();
  wordDetail();
}
function reviewWord() {
  let z = spread(),
    a = z.learn;
  if (!a.length) return notice("Open a word and choose Learn to begin.");
  let i = (z.review || 0) % a.length,
    k = a[i],
    r = wordRecord(k);
  z.review = i + 1;
  persist();
  dialog2(
    "Recall",
    "<h2>" +
      esc(k) +
      "</h2><details><summary>Reveal meaning</summary><p>" +
      esc(r.known ? r.w[4] : r.c?.meaning || "Add a definition in Words") +
      "</p></details>" +
      btn(
        "Open entry",
        "modal.close();openWordKey(spread().learn[" + i + "])",
      ) +
      btn("Next", "reviewWord()"),
  );
}
wordDetail = function () {
  oldWord2();
  main
    .querySelector("h1")
    ?.insertAdjacentHTML(
      "afterend",
      btn(
        spread().learn.includes(currentWord.toLowerCase())
          ? "✓ Learning · remove"
          : "+ Learn this word",
        "learnWord()",
        "quiet",
      ),
    );
};
showWords = function () {
  oldLex2();
  main
    .querySelector("h1")
    ?.parentElement.insertAdjacentHTML(
      "afterend",
      "<div class=actions>" +
        btn("Review · " + spread().learn.length, "reviewWord()") +
        btn(
          "Favourites · " + state.savedWords.length,
          "onlySaved=true;wordList()",
          "quiet",
        ) +
        "</div>",
    );
};
notebook = function () {
  oldKeep2();
  main.insertAdjacentHTML(
    "afterbegin",
    "<div class=actions>" +
      btn("Poetry cabinet", "go('verse')") +
      btn("Journal", "journal()") +
      "</div>",
  );
};
const oldCard2 = buildWordCard;
buildWordCard = function (g, hit) {
  let w = words.find((x) => norm(x[0]) === norm(g.word));
  if (hit && hit.page > (state.reading[hit.id]?.page || 0)) hit = null;
  oldCard2(w ? { ...g, phonetic: "/" + w[2] + "/ · " + w[3] } : g, hit);
  let e = $(".hero-word");
  if (!e) return;
  if (w && !hit)
    e.querySelector(".actions").insertAdjacentHTML(
      "beforebegin",
      "<blockquote>" + esc(w[5]) + "</blockquote>",
    );
  if (w)
    e.insertAdjacentHTML(
      "beforeend",
      "<details><summary>Origins & lore</summary><p>" +
        esc(w[6]) +
        "</p><p>" +
        esc(w[7]) +
        "</p></details>",
    );
};
const oldLoadWord2 = loadDailyWord;
loadDailyWord = async function () {
  const w = words[(day + wordOffset) % words.length];
  if (!wordOffset ? day % 4 !== 0 || !shelf.length : wordOffset % 3 === 1) {
    discoveryGeneration++;
    buildWordCard(
      { word: w[0], pos: w[1], meaning: w[4] },
      state.vocabularyScan?.hits?.[w[0].toLowerCase()],
    );
    return;
  }
  await oldLoadWord2();
};
let busy2 = false;
function refreshDue() {
  if (
    state.wifi2 &&
    Date.now() - (state.tried2 || 0) > 86400000 &&
    globalThis.MarginaliaAndroid?.wifiReady?.()
  )
    refresh2(true);
}
async function refresh2(auto = false) {
  if (busy2) return;
  if (
    !auto &&
    !confirm(
      "Get classic poems from PoetryDB and recent book listings from Open Library? Only public search terms are sent.",
    )
  )
    return;
  busy2 = true;
  state.tried2 = Date.now();
  let z = spread(),
    got = 0,
    ok = 0;
  try {
    let r = await fetch(
      "https://openlibrary.org/search.json?" +
        new URLSearchParams({
          q:
            "subject:" +
            ["fiction", "poetry", "mystery", "feminism"][day % 4] +
            " AND first_publish_year:[2020 TO " +
            new Date().getFullYear() +
            "]",
          fields: "key,title,author_name,first_publish_year",
          limit: "24",
        }),
      { credentials: "omit", signal: AbortSignal.timeout(12000) },
    );
    if (!r.ok) throw Error();
    for (let d of (await r.json()).docs) {
      let a = d.author_name?.[0],
        t = d.title,
        y = Number(d.first_publish_year);
      if (
        typeof a !== "string" ||
        typeof t !== "string" ||
        !(y >= 2020 && y <= new Date().getFullYear()) ||
        t.length > 130 ||
        a.length > 100 ||
        /orwell/i.test(a) ||
        z.news.some((x) => x[0] === t)
      )
        continue;
      z.news.unshift([t, a, y, "Open Library · new discovery, unreviewed"]);
      got++;
    }
    z.news = z.news.slice(0, 60);
    ok++;
  } catch {}
  try {
    let r = await fetch("https://poetrydb.org/random/12", {
      credentials: "omit",
      signal: AbortSignal.timeout(12000),
    });
    if (!r.ok) throw Error();
    for (let p of await r.json()) {
      if (
        !publicPoets.has(p.author) ||
        !Array.isArray(p.lines) ||
        typeof p.title !== "string" ||
        p.lines.length > 90 ||
        p.lines.length < 4
      )
        continue;
      let text = p.lines.join("\n"),
        id = "refresh-" + stableHash(p.author + p.title);
      if (
        text.length > 6500 ||
        poems.some((q) => firstLine(q.text) === firstLine(text)) ||
        state.importedPoems.some((q) => q.id === id)
      )
        continue;
      state.importedPoems.push({
        id,
        title: p.title,
        author: p.author,
        text,
        theme: "Discoveries",
        source: "https://poetrydb.org/author/" + encodeURIComponent(p.author),
      });
      got++;
    }
    ok++;
  } catch {}
  try {
    if (!auto && (await openWordNet())) await extendVocabulary(true);
  } catch {}
  let n = 0;
  state.importedPoems = state.importedPoems
    .reverse()
    .filter(
      (p) =>
        !p.id.startsWith("refresh-") ||
        state.savedPoems?.includes(p.id) ||
        state.poemNotes?.[p.id] ||
        p.id === state.dailyVerse?.id ||
        ++n <= 80,
    )
    .reverse();
  if (page !== "poem") syncVerse();
  busy2 = false;
  state.refreshStatus = ok
    ? got + " additions · " + ok + " of 2 sources reached"
    : "Sources unavailable. Your offline collection is ready.";
  persist();
  if (!auto) {
    notice(state.refreshStatus);
    if (page === "settings") settings();
  }
}
settings = function () {
  oldSet2();
  const labels = [
    "A weathered journal · ridgelines and ochre",
    "Print shop · carmine and cream",
    "Field notes · fern and sage",
    "After hours · plum and starlight",
    "Daylight · paper and sepia",
  ];
  main.querySelectorAll(".theme-sample").forEach((el, i) => {
    el.innerHTML =
      plate(el.dataset.sample) +
      "<span>" +
      themes[el.dataset.sample] +
      "</span><small>" +
      labels[i] +
      "</small>";
  });
  main
    .querySelector(".theme-grid")
    .parentElement.insertAdjacentHTML(
      "afterend",
      "<section class=quiet-panel><h2>Fresh pages</h2><p class=muted>" +
        esc(
          state.refreshStatus ||
            "Classic poems and recent book listings. You can always keep reading offline.",
        ) +
        "</p>" +
        btn("Refresh now", "refresh2()") +
        (globalThis.MarginaliaAndroid?.wifiReady
          ? '<p><label><input type=checkbox style="width:auto" ' +
            (state.wifi2 ? "checked" : "") +
            ' onchange="state.wifi2=this.checked;persist();refreshDue()"> Refresh on unmetered Wi-Fi when Today opens, at most daily</label></p>'
          : "") +
        "<p>" +
        curatedPoems.length +
        " starter poems · " +
        spread().news.length +
        " recent listings</p>" +
        btn(
          "Reset hidden authors & books",
          "spread().hidden=[];spread().banned=[];persist();notice(&quot;Reset&quot;)",
          "quiet",
        ) +
        btn("Reading journal", "journal()") +
        "</section>",
    );
};

/* 2.1 — immersive paginated reading. Logical book pages and text offsets remain
   unchanged for bookmarks, annotations, old backups and chapter links. */
let leafView=null, leafLanding=null, leafDirection=0, lastReaderBook=null;
let leafControls=false, nativeReading=false, leafResizeTimer=0, leafPrevPdfText=false, leafObserver=null;
const leafBaseReader=reader, leafBaseJump=jumpPage, leafBaseOpen=openBook, leafBaseDraw=draw, leafBaseApply=applyReaderLayout;
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function nativeMode(on){
 if(nativeReading===on)return;
 nativeReading=on;
 try{globalThis.MarginaliaAndroid?.readingMode?.(on)}catch{}
}
function leafHaptic(){
 if(state.vibrate===false)return;
 try{if(globalThis.MarginaliaAndroid?.pageHaptic)globalThis.MarginaliaAndroid.pageHaptic();else navigator.vibrate?.(8)}catch{}
}
function leafAnimate(node,direction){
 if(!node||!direction||reducedMotion()||state.turnMotion==='none')return;
 node.getAnimations().forEach(a=>a.cancel());
 node.animate(state.turnMotion==='fade'?[{opacity:.42},{opacity:1}]:[
  {transform:'translateX('+(direction*22)+'px)',opacity:.55},
  {transform:'translateX(0)',opacity:1}
 ],{duration:180,easing:'cubic-bezier(.22,.8,.25,1)'});
}
function leafSetControls(show){
 leafControls=show;readerFocus=!show;
 if(page!=='reader')return;
 document.body.classList.toggle('leaf-controls',show);
 document.body.classList.toggle('reading-focus',!show);
 const tools=$('.leaf-toolbar'),bottom=$('.leaf-bottom');
 if(tools)tools.inert=!show;
 if(bottom)bottom.inert=!show;
}
toggleReaderFocus=function(){if(page==='reader')leafSetControls(!leafControls)};
applyReaderLayout=function(){
 leafBaseApply();
 if(page==='reader'){
  document.body.classList.add('leaf-reader');
  leafSetControls(leafControls);
  $('#readingPage')?.style.setProperty('--leaf-margin',String(Math.max(10,Math.min(50,state.readerLayout.margin)))+'px');
  scheduleLeafMeasure();
 }
};
const leafOriginalTheme=setTheme;
setTheme=function(t){leafOriginalTheme(t);if(page==='reader'){document.body.classList.add('leaf-reader');leafSetControls(leafControls);scheduleLeafMeasure()}};
function leafParts(){
 const box=$('#readingPage'),t=$('#textpage');
 return {box,t};
}
function leafMeasure(restore=true){
 if(page!=='reader'||!leafView||!leafView.box.isConnected)return;
 let v=leafView,{box,t}=v;
 if(v.columns&&t){
  const w=t.clientWidth;
  if(!w)return;
  v.step=w;
  v.count=Math.max(1,Math.round(t.scrollWidth/w));
  if(restore&&v.anchor!=null){
    const pos=leafColumnForOffset(t,v.anchor,w);
    if(pos!=null)v.index=pos;
  }
  if(v.pending!=null){v.index=v.pending<0?v.count-1:v.pending;v.pending=null}
  v.index=Math.min(v.count-1,Math.max(0,v.index));
  t.scrollLeft=v.index*w;
 }else{
  v.step=Math.max(1,box.clientHeight-32);
  v.count=Math.max(1,Math.ceil(Math.max(0,box.scrollHeight-box.clientHeight)/v.step)+1);
  if(v.pending!=null){v.index=v.pending<0?v.count-1:v.pending;v.pending=null}
  v.index=Math.min(v.count-1,Math.max(0,v.index));
  if(restore)box.scrollTop=v.index*v.step;
 }
 leafUpdate(false);
}
function leafColumnForOffset(t,off,w){
 if(!Number.isInteger(off)||off<0)return null;
 const walker=document.createTreeWalker(t,NodeFilter.SHOW_TEXT);
 let n,left=off;
 while(n=walker.nextNode()){
  if(left>=n.length&&n.length){left-=n.length;continue}
  if(!n.length)continue;
  const r=document.createRange();r.setStart(n,Math.min(left,n.length-1));r.setEnd(n,Math.min(left+1,n.length));
  const rect=r.getBoundingClientRect();
  if(rect.width||rect.height)return Math.max(0,Math.floor((rect.left-t.getBoundingClientRect().left+t.scrollLeft+1)/w));
  break;
 }
 return null;
}
function leafAnchor(t){
 if(!t||!document.caretRangeFromPoint)return null;
 const rect=t.getBoundingClientRect();
 for(let yy=2;yy<Math.min(80,rect.height);yy+=7){
  for(let xx=2;xx<Math.min(75,rect.width);xx+=9){
   const r=document.caretRangeFromPoint(rect.left+xx,rect.top+yy);
   if(r?.startContainer&&t.contains(r.startContainer)){
    try{const prefix=document.createRange();prefix.selectNodeContents(t);prefix.setEnd(r.startContainer,r.startOffset);return prefix.toString().length}catch{}
   }
  }
 }
 return null;
}
function leafSave(){
 let v=leafView;
 if(!v||page!=='reader'||v.id!==selectedBook?.id||v.page!==readerPage)return;
 if(v.columns)v.anchor=leafAnchor(v.t);
 updateProgress(v.id,{leaf:{page:readerPage,index:v.index,anchor:v.anchor??null}});
}
function leafUpdate(save=false){
 let v=leafView;if(!v||page!=='reader')return;
 const f=(v.index+1)/v.count,percent=Math.max(0,Math.min(100,100*(readerPage-1+f)/Math.max(1,totalPages)));
 const c=currentChapters?.filter(x=>x.page<=readerPage).at(-1);
 const end=(currentChapters?.find(x=>x.page>readerPage)?.page||totalPages+1)-1;
 const cp=c?Math.round(100*(readerPage-c.page+f)/Math.max(1,end-c.page+1)):null;
 const lbl=$('#leafStatus');if(lbl){
  lbl.querySelector('.leaf-pct').textContent=(percent<1&&percent>0?percent.toFixed(1):Math.floor(percent))+'%';
  lbl.querySelector('.leaf-location').textContent=c?' '+c.title:'Page '+readerPage+' / '+totalPages;
  lbl.querySelector('.leaf-line i').style.width=percent+'%';
  lbl.querySelector('.leaf-extra').textContent=(c?cp+'% of chapter · ':'')+readerPage+'/'+totalPages+(v.count>1?' · '+(v.index+1)+'/'+v.count:'');
 }
 for(const b of document.querySelectorAll('[data-leaf-turn]')){
  b.disabled=Number(b.dataset.leafTurn)<0?readerPage===1&&v.index===0:readerPage===totalPages&&v.index===v.count-1;
 }
 const chapterBox=$('.leaf-bottom .chapter2');
 if(chapterBox){
  const sample=spread().sessions.filter(x=>x.id===selectedBook.id&&x.start!==activeSession?.start).concat(activeSession||[]);
  const turns=sample.reduce((a,x)=>a+x.turns,0),ms=sample.reduce((a,x)=>a+x.ms,0);
  const rate=turns>=3&&ms>=30000?ms/turns:0;
  const remaining=totalPages-readerPage+1-f;
  const bookTime=rate?'~'+Math.ceil(rate*remaining/60000)+' min left':'Page '+readerPage+' / '+totalPages;
  const chapterTime=rate?'~'+Math.ceil(rate*(end-readerPage+1-f)/60000)+' min left':cp+'%';
  chapterBox.innerHTML='<div class=line><span>'+Math.floor(percent)+'% of book</span><span>'+bookTime+'</span></div>'+
    (c?'<div class=line><span>'+esc(c.title)+'</span><span>'+chapterTime+'</span></div><progress value="'+cp+'" max="100"></progress>':'');
 }
 if(save)leafSave();
}
function scheduleLeafMeasure(){
 clearTimeout(leafResizeTimer);leafResizeTimer=setTimeout(()=>leafMeasure(true),70);
}
function leafTurn(n){
 let v=leafView;if(page!=='reader'||!v||modal.open||!n)return;
 if(window.getSelection()?.toString().trim())return;
 if(v.index+n>=0&&v.index+n<v.count){
  v.index+=n;v.anchor=null;
  if(v.columns)v.t.scrollLeft=v.index*v.step;else v.box.scrollTop=v.index*v.step;
  leafHaptic();leafUpdate(true);leafAnimate(v.columns?v.t:v.box,n);return;
 }
 if(readerPage+n<1||readerPage+n>totalPages){if(n>0)leafSetControls(true);return}
 leafLanding=n<0?-1:0;leafDirection=n;
 jumpPage(readerPage+n);
}
turnPage=leafTurn;
jumpPage=function(n,returning=false){
 if(page!=='reader'||!Number.isFinite(n))return;
 const dest=Math.min(totalPages,Math.max(1,Math.round(n)));
 if(dest===readerPage){leafSetControls(false);return}
 if(leafLanding==null)leafLanding=0;
 if(!leafDirection)leafDirection=dest>readerPage?1:-1;
 leafHaptic();leafView=null;
 leafBaseJump(dest,returning);
};
openBook=async function(id,target=null){
 leafControls=false;readerFocus=true;leafDirection=0;const toast=$('#toast');if(toast)toast.hidden=true;leafLanding=target==null?null:0;leafView=null;
 if(lastReaderBook!==id){leafPrevPdfText=false;lastReaderBook=id}
 nativeMode(true);
 await leafBaseOpen(id,target);
 if(page!=='reader'||!$('#readingPage'))nativeMode(false);
};
draw=function(){
 leafBaseDraw();
 nativeMode(page==='reader'&&!!$('#readingPage'));
 if(page!=='reader'){leafObserver?.disconnect();leafView=null;leafControls=false}
};
function leafToggleTranscript(){
 leafPrevPdfText=!leafPrevPdfText;leafLanding=0;reader();
}
function leafGestures(box){
 let point=null, suppress=0;
 const ignore=e=>e.target.closest('button,a,input,select,summary,mark,textarea,figure,img');
 const selection=()=>!!window.getSelection()?.toString().trim();
 box.addEventListener('touchstart',e=>{
  point=e.touches.length===1&&!ignore(e)?{x:e.touches[0].clientX,y:e.touches[0].clientY,t:performance.now()}:null;
 },{passive:true});
 box.addEventListener('touchcancel',()=>point=null,{passive:true});
 box.addEventListener('touchend',e=>{
  const s=point;point=null;if(!s||!e.changedTouches.length||ignore(e)||selection()||modal.open)return;
  const t=e.changedTouches[0],x=t.clientX-s.x,y=t.clientY-s.y,dt=performance.now()-s.t;
  if(!state.noSwipe&&Math.abs(x)>46&&Math.abs(x)>Math.abs(y)*1.6&&dt<1000&&!(selectedBook.kind==='pdf'&&zoom>1.05)){
   suppress=performance.now()+500;if(e.cancelable)e.preventDefault();leafTurn(x<0?1:-1);return;
  }
  if(Math.abs(x)<10&&Math.abs(y)<10&&dt<280){
   suppress=performance.now()+380;
   if(e.cancelable)e.preventDefault();
   const ratio=(t.clientX-box.getBoundingClientRect().left)/box.clientWidth;
   if(ratio<.25)leafTurn(-1);else if(ratio>.75)leafTurn(1);else leafSetControls(!leafControls);
  }
 },{passive:false});
 box.addEventListener('click',e=>{
  if(performance.now()<suppress||ignore(e)||selection()||modal.open)return;
  const ratio=(e.clientX-box.getBoundingClientRect().left)/box.clientWidth;
  if(ratio<.25)leafTurn(-1);else if(ratio>.75)leafTurn(1);else leafSetControls(!leafControls);
 });
}
reader=function(){
 const old=leafView;
 if(old&&old.id===selectedBook?.id&&old.page===readerPage&&old.columns)old.anchor=leafAnchor(old.t)??old.anchor;
 leafBaseReader();
 if(page!=='reader'||!selectedBook)return;
 let {box,t}=leafParts();if(!box)return;
 document.body.classList.add('leaf-reader');
 nativeMode(true);
 const stored=progress(selectedBook.id).leaf;
 const remember=old?.id===selectedBook.id&&old.page===readerPage?old:stored?.page===readerPage?stored:null;
 const b=selectedBook;
 const columns=!!t&&!(currentImagePages[readerPage]?.length);
 box.style.setProperty('--leaf-margin',String(Math.max(10,Math.min(50,state.readerLayout.margin)))+'px');
 leafView={id:b.id,page:readerPage,box,t,columns,index:remember?.index||0,anchor:remember?.anchor??null,pending:leafLanding,count:1,step:1};
 leafLanding=null;
 box.classList.toggle('leaf-columns',columns);
 box.classList.toggle('leaf-scroll',!columns);
 if(b.kind==='pdf'){
  box.classList.toggle('leaf-transcript',leafPrevPdfText);
  if(leafPrevPdfText)box.querySelector('details').open=true;
 }
 const head=$('.reader-head'),body=$('.reader-body'),foot=$('.readerfoot'),slider=$('#readerSlider'),chapter=$('.chapter2');
 head.classList.add('leaf-toolbar');
 head.querySelector('.readcontrols').open=false;
 head.querySelector('.readcontrols summary').textContent='Reading tools';
 head.querySelector('.topnav').insertAdjacentHTML('afterbegin',b.kind==='pdf'?btn(leafPrevPdfText?'Original PDF':'Selectable text','leafToggleTranscript()'): '');
 const tools=head.querySelector('.topnav');
 for(let button of tools.querySelectorAll('button'))if(button.textContent==='Focus mode')button.textContent='Hide controls';
 const lower=document.createElement('div');lower.className='leaf-bottom';
 lower.innerHTML='<div class=leaf-chapter>'+ (currentChapters.length?btn('Contents','chapterList()','quiet'):'')+btn('Hide controls','leafSetControls(false)','quiet')+'</div>';
 if(chapter)lower.append(chapter);
 if(slider){slider.setAttribute('aria-label','Jump to source page');lower.append(slider)}
 if(foot){
  foot.querySelector('button:first-child').dataset.leafTurn='-1';
  foot.querySelector('button:last-child').dataset.leafTurn='1';
  lower.append(foot);
 }
 const ret=[...body.children].find(el=>el.tagName==='BUTTON'&&el.textContent.startsWith('↶'));if(ret)lower.append(ret);
 body.append(lower);
 body.querySelectorAll(':scope > .mini,:scope > .progress').forEach(x=>x.remove());
 box.querySelector('.reader-folio')?.remove();
 const status=document.createElement('button');status.id='leafStatus';status.setAttribute('aria-label','Reading progress and controls');status.onclick=()=>leafSetControls(!leafControls);
 status.innerHTML='<span class=leaf-meta><span class=leaf-location></span><span class=leaf-pct></span></span><span class=leaf-line><i></i></span><span class=leaf-extra></span>';
 body.append(status);
 leafSetControls(leafControls);leafGestures(box);
 const v=leafView;
 if(!v.columns)box.addEventListener('scroll',()=>{
  if(leafView!==v||!box.isConnected)return;
  const i=Math.min(v.count-1,Math.max(0,Math.round(box.scrollTop/v.step)));
  if(i!==v.index){v.index=i;leafUpdate(true)}
 },{passive:true});
 leafMeasure(true);
 // Keep screen position when font metrics, the viewport, or illustrations settle.
 requestAnimationFrame(()=>{if(leafView===v)leafMeasure(true)});
 document.fonts?.ready.then(()=>{if(leafView===v)leafMeasure(true)});
 leafObserver?.disconnect();
 const observer=leafObserver=new ResizeObserver(()=>{if(leafView!==v||!box.isConnected){observer.disconnect();return}scheduleLeafMeasure()});
 observer.observe(box);
 if(t)observer.observe(t);
 box.addEventListener('load',scheduleLeafMeasure,true);
 if(leafDirection){leafSave();leafAnimate(box,leafDirection);leafDirection=0}
};
const leafPrevRenderPdf=renderPdf;
renderPdf=async function(){
 await leafPrevRenderPdf();
 if(page==='reader'&&selectedBook?.kind==='pdf')scheduleLeafMeasure();
};
window.addEventListener('resize',scheduleLeafMeasure,{passive:true});
window.addEventListener('pagehide',()=>{leafSave();nativeMode(false)});
document.addEventListener('keydown',e=>{
 if(page!=='reader'||modal.open||e.target.matches('input,textarea,select,button'))return;
 if(['ArrowRight','PageDown','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();leafTurn(['ArrowRight','PageDown'].includes(e.key)?1:-1)}
 if(e.key==='Escape'){leafSetControls(!leafControls)}
});
const leafPrevSettings=readerSettings;
readerSettings=function(){
 leafPrevSettings();
 modal.insertAdjacentHTML('beforeend','<label>Page-turn motion <select id=leafMotion><option value=slide>Soft slide</option><option value=fade>Fade</option><option value=none>Instant</option></select></label><p><label><input type=checkbox id=leafHaptics '+(state.vibrate!==false?'checked':'')+' style="width:auto"> Subtle page-turn haptics</label></p>');
 $('#leafMotion').value=state.turnMotion||'slide';
 $('#leafMotion').onchange=e=>{state.turnMotion=e.target.value;persist()};
 $('#leafHaptics').onchange=e=>{state.vibrate=e.target.checked;persist();if(state.vibrate)leafHaptic()};
 for(let el of modal.querySelectorAll('#readerTypeface,#textSize,#readerLine,#readerMargin,#readerAlign')){
  el.addEventListener('input',()=>{document.body.classList.add('leaf-reader');leafSetControls(leafControls);scheduleLeafMeasure()});
  el.addEventListener('change',()=>{document.body.classList.add('leaf-reader');leafSetControls(leafControls);scheduleLeafMeasure()});
 }
};
