var CATS = {
  fest:     { label: "Fest",     color: "#ff4fa3" },
  tech:     { label: "Tech",     color: "#c6ff3d" },
  cultural: { label: "Cultural", color: "#b9a7ff" },
  sports:   { label: "Sports",   color: "#ffd23f" },
  academic: { label: "Academic", color: "#9fd3ff" },
  club:     { label: "Clubs",    color: "#7dffd8" }
};

var EVENTS = [
  { s: "2026-11-03", t: "Byte Rush 24-Hour Hackathon", c: "tech", time: "10:00 AM", v: "CS Block, Lab 2", d: "Teams of four build a working app overnight. Judging at 10 AM the next day." },
  { s: "2026-11-06", t: "Rangoli and Diya Decor Contest", c: "cultural", time: "3:00 PM", v: "Main Quad", d: "Pre-Diwali contest open to every department. Bring your own colors." },
  { s: "2026-11-09", e: "2026-11-14", t: "Mid-Semester Exams", c: "academic", time: "All week", v: "Exam Halls A to D", d: "Seating lists go up on the notice board two days before." },
  { s: "2026-11-20", t: "Open Mic Night", c: "cultural", time: "6:00 PM", v: "Amphitheatre", d: "Music, poetry, stand-up. Sign up at the cultural club desk." },
  { s: "2026-11-21", t: "Inter-Department Cricket Cup", c: "sports", time: "8:00 AM", v: "Sports Ground", d: "Knockout format. Finals under lights in the evening." },
  { s: "2026-11-28", t: "Alumni Meet and Career Talks", c: "club", time: "11:00 AM", v: "Seminar Hall", d: "Five alumni talk about their first jobs. Q&A and lunch after." },
  { s: "2026-12-04", t: "Robotics Expo", c: "tech", time: "10:00 AM", v: "Workshop Block", d: "Line followers, arm bots and one very confused drone." },
  { s: "2026-12-11", e: "2026-12-12", t: "Retro Nite Annual Fest", c: "fest", time: "4:00 PM", v: "Central Lawn", d: "Two days of bands, dance battles and food stalls. Dress like it is 1999." },
  { s: "2026-12-19", e: "2027-01-03", t: "Winter Break", c: "academic", time: "All day", v: "Campus closed", d: "Hostels shut on 19 Dec. Library stays open on weekdays." },
  { s: "2027-01-04", t: "Classes Resume", c: "academic", time: "9:00 AM", v: "All blocks", d: "New timetable is on the student portal." },
  { s: "2027-01-15", t: "Kite Day on the Terrace", c: "cultural", time: "2:00 PM", v: "Hostel Terrace", d: "Free kites for the first 100 students. Best cut wins a trophy." },
  { s: "2027-01-26", t: "Republic Day Flag Hoisting", c: "club", time: "8:30 AM", v: "Main Quad", d: "NCC and NSS march past, followed by tea and snacks." },
  { s: "2027-02-05", e: "2027-02-07", t: "Cyberfest 2K27 Techfest", c: "fest", time: "9:00 AM", v: "Whole campus", d: "Coding rounds, gaming arena, workshops and a robot soccer final." },
  { s: "2027-02-12", t: "Inter-College Football League", c: "sports", time: "3:30 PM", v: "Football Ground", d: "Eight colleges, one trophy. Free entry." }
];

var MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

var MONFULL = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];

var DAYN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var WD = ["S", "M", "T", "W", "T", "F", "S"];
var VIEWS = ["home", "planner", "submit"];

var K_SAVED = "cc2k-saved";
var K_MINE = "cc2k-mine";

function pd(s) {
  var p = s.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2]);
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function key(y, m, d) {
  return y + "-" + pad(m + 1) + "-" + pad(d);
}

function mk(tag, cls, text) {
  var el = document.createElement(tag);

  if (cls) el.className = cls;
  if (text != null) el.textContent = text;

  return el;
}

function load(k) {
  try {
    var v = JSON.parse(localStorage.getItem(k) || "[]");
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}

function store(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
}

var now = new Date();
var today = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate()
);

var saved = load(K_SAVED);
var mine = load(K_MINE);

function prep(ev) {
  ev.a = pd(ev.s);
  ev.b = ev.e ? pd(ev.e) : ev.a;
  ev.id = ev.s + "|" + ev.t;

  return ev;
}

EVENTS.forEach(prep);

mine.forEach(function (r) {
  if (r && r.s && r.t && CATS[r.c]) {
    r.mine = true;
    EVENTS.push(prep(r));
  }
});

function sortEvents() {
  EVENTS.sort(function (x, y) {
    return x.a - y.a || x.t.localeCompare(y.t);
  });
}

sortEvents();

var months = [];

function computeMonths() {
  months = [];

  EVENTS.forEach(function (ev) {
    for (
      var d = new Date(ev.a.getFullYear(), ev.a.getMonth(), 1);
      d <= ev.b;
      d = new Date(d.getFullYear(), d.getMonth() + 1, 1)
    ) {
      var k = d.getFullYear() + "-" + pad(d.getMonth() + 1);

      if (months.indexOf(k) < 0) {
        months.push(k);
      }
    }
  });

  months.sort();
}

computeMonths();

var state = {
  cat: "all",
  month: "all",
  day: null,
  gridMonth: months[0]
};

function upcomingList() {
  return EVENTS.filter(function (ev) {
    return ev.b >= today;
  });
}

(function () {
  var up = upcomingList();

  if (up.length) {
    var u = up[0].a < today ? today : up[0].a;
    var uk = u.getFullYear() + "-" + pad(u.getMonth() + 1);

    if (months.indexOf(uk) >= 0) {
      state.gridMonth = uk;
    }
  }
})();

/* ---------- HELPERS ---------- */

function fmtDate(d) {
  return DAYN[d.getDay()] + ", " +
    pad(d.getDate()) + " " +
    MON[d.getMonth()] + " " +
    d.getFullYear();
}

function detailsText(ev) {
  var when = fmtDate(ev.a) +
    (ev.b.getTime() !== ev.a.getTime()
      ? " to " + fmtDate(ev.b)
      : "");

  return ev.t + "\n" +
    when + ", " + ev.time + "\n" +
    ev.v +
    (ev.d ? "\n" + ev.d : "");
}

function byId(id) {
  for (var i = 0; i < EVENTS.length; i++) {
    if (EVENTS[i].id === id) {
      return EVENTS[i];
    }
  }

  return null;
}

function isSaved(id) {
  return saved.indexOf(id) >= 0;
}

var toastTimer = null;

function toast(msg) {
  var t = document.getElementById("toast");

  t.textContent = msg;
  t.hidden = false;

  clearTimeout(toastTimer);

  toastTimer = setTimeout(function () {
    t.hidden = true;
  }, 2600);
}

function copyText(text, okMsg) {
  function fallback() {
    var ta = document.createElement("textarea");

    ta.value = text;
    ta.setAttribute("readonly", "");

    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.left = "0";
    ta.style.top = "0";

    document.body.appendChild(ta);
    ta.select();

    var ok = false;

    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }

    document.body.removeChild(ta);

    toast(
      ok
        ? okMsg
        : "Copy is blocked in this view. Select the text and copy it by hand."
    );
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          toast(okMsg);
        },
        fallback
      );
    } else {
      fallback();
    }
  } catch (e) {
    fallback();
  }
}





/* ---------- FILTERS ---------- */

function buildCatChips() {
  var row = document.getElementById("catRow");

  function chip(val, label, color) {
    var b = mk("button", "chip", label);

    b.type = "button";
    b.dataset.group = "cat";
    b.dataset.val = val;

    b.style.setProperty("--c", color);

    row.appendChild(b);
  }

  chip("all", "All", "#ffffff");

  Object.keys(CATS).forEach(function (k) {
    chip(k, CATS[k].label, CATS[k].color);
  });
}

function buildMonthChips() {
  var row = document.getElementById("monRow");

  Array.prototype.slice.call(
    row.querySelectorAll(".chip")
  ).forEach(function (b) {
    row.removeChild(b);
  });

  function chip(val, label) {
    var b = mk("button", "chip", label);

    b.type = "button";
    b.dataset.group = "month";
    b.dataset.val = val;

    b.style.setProperty("--c", "#ffffff");

    row.appendChild(b);
  }

  chip("all", "All");

  months.forEach(function (k) {
    var p = k.split("-");

    chip(
      k,
      MON[Number(p[1]) - 1] + " " + p[0].slice(2)
    );
  });
}

function matchesCat(ev) {
  return state.cat === "all" || ev.c === state.cat;
}

function overlapsMonth(ev, k) {
  var p = k.split("-").map(Number);

  var first = new Date(p[0], p[1] - 1, 1);
  var last = new Date(p[0], p[1], 0);

  return ev.a <= last && ev.b >= first;
}

/* ---------- CALENDAR VIEW ---------- */




function renderGrid() {
  var p = state.gridMonth.split("-").map(Number);

  var y = p[0];
  var m = p[1] - 1;

  document.getElementById("calTitle").textContent =
    MONFULL[m].toUpperCase() + " " + y;

  var grid = document.getElementById("grid");
  grid.textContent = "";

  WD.forEach(function (w) {
    grid.appendChild(mk("div", "wd", w));
  });

  var lead = new Date(y, m, 1).getDay();
  var days = new Date(y, m + 1, 0).getDate();

  for (var i = 0; i < lead; i++) {
    grid.appendChild(mk("div", "day off"));
  }

  for (var d = 1; d <= days; d++) {
    var dt = new Date(y, m, d);

    var evs = EVENTS.filter(function (ev) {
      return matchesCat(ev) && ev.a <= dt && ev.b >= dt;
    });

    var cell = mk(
      evs.length ? "button" : "div",
      "day",
      String(d)
    );

    if (evs.length) {
      cell.type = "button";
      cell.className += " has";

      cell.style.setProperty(
        "--c",
        CATS[evs[0].c].color
      );

      cell.dataset.key = key(y, m, d);

      cell.setAttribute(
        "aria-label",
        MONFULL[m] + " " + d + ", " +
        evs.length +
        (evs.length > 1 ? " events" : " event")
      );

      if (state.day === cell.dataset.key) {
        cell.className += " sel";
      }
    }

    if (dt.getTime() === today.getTime()) {
      cell.className += " today";
    }

    grid.appendChild(cell);
  }
}

function eventCard(ev, mode) {
  var card = mk("article", "ev");

  card.style.setProperty("--c", CATS[ev.c].color);

  var stk = mk("div", "stk");

  stk.appendChild(
    mk("span", "m", MON[ev.a.getMonth()])
  );

  var multi = ev.b.getTime() !== ev.a.getTime();

  stk.appendChild(
    mk(
      "span",
      "d",
      multi
        ? ev.a.getDate() + "-" + ev.b.getDate()
        : pad(ev.a.getDate())
    )
  );

  var h = mk("h3", null, ev.t);

  if (ev.a <= today && ev.b >= today) {
    h.appendChild(
      mk("span", "now", "HAPPENING NOW")
    );
  }

  if (ev.mine) {
    h.appendChild(mk("span", "mine", "YOURS"));
  }

  var tag = mk("span", "tag", CATS[ev.c].label);

  var range = multi
    ? " to " + MON[ev.b.getMonth()] + " " + pad(ev.b.getDate())
    : "";

  var meta = mk(
    "div",
    "meta",
    fmtDate(ev.a) + " | " +
    ev.time + " | " +
    ev.v + range
  );

  card.appendChild(stk);
  card.appendChild(h);
  card.appendChild(tag);
  card.appendChild(meta);

  if (ev.d) {
    card.appendChild(mk("p", "desc", ev.d));
  }

  var act = mk("div", "actions");

  var sv = mk(
    "button",
    "chip",
    mode === "planner"
      ? "Remove"
      : (isSaved(ev.id) ? "Saved to planner" : "Add to planner")
  );

  sv.type = "button";
  sv.dataset.act = "save";
  sv.dataset.id = ev.id;

  sv.style.setProperty(
    "--c",
    mode === "planner" ? "#ffd23f" : "#c6ff3d"
  );

  if (mode !== "planner") {
    sv.setAttribute(
      "aria-pressed",
      String(isSaved(ev.id))
    );
  }

  var cp = mk("button", "chip", "Copy details");

  cp.type = "button";
  cp.dataset.act = "copy";
  cp.dataset.id = ev.id;

  cp.style.setProperty("--c", "#ffffff");

  act.appendChild(sv);
  act.appendChild(cp);

  card.appendChild(act);

  return card;
}

function renderList() {
  var list = document.getElementById("list");

  list.textContent = "";

  var dayDate = state.day ? pd(state.day) : null;

  var shown = EVENTS.filter(function (ev) {
    if (!matchesCat(ev)) {
      return false;
    }

    if (dayDate) {
      return ev.a <= dayDate && ev.b >= dayDate;
    }

    if (state.month !== "all") {
      return overlapsMonth(ev, state.month);
    }

    return true;
  });





  document.getElementById("count").textContent =
    shown.length +
    (shown.length === 1
      ? " EVENT FOUND"
      : " EVENTS FOUND");

  document.getElementById("dayNote").textContent =
    dayDate
      ? "ONLY " + MON[dayDate.getMonth()] + " " + pad(dayDate.getDate())
      : "";

  if (!shown.length) {
    var e = mk("div", "empty");

    e.appendChild(
      mk("span", null, "No events match these filters.")
    );

    var b = mk("button", "chip", "Reset filters");

    b.type = "button";
    b.dataset.act = "reset";
    b.style.setProperty("--c", "#ffd23f");

    e.appendChild(b);
    list.appendChild(e);

    return;
  }

  shown.forEach(function (ev) {
    list.appendChild(eventCard(ev, "home"));
  });
}

function renderChips() {
  document.querySelectorAll(".controls .chip").forEach(function (b) {
    b.setAttribute(
      "aria-pressed",
      String(state[b.dataset.group] === b.dataset.val)
    );
  });
}

function renderCountdown() {
  var up = upcomingList();

  var num = document.getElementById("cd-num");
  var name = document.getElementById("cd-name");
  var label = document.getElementById("cd-label");

  if (!up.length) {
    label.textContent = "SCHEDULE STATUS";
    num.textContent = "DONE";
    name.textContent = "No upcoming events listed.";

    return;
  }

  var ev = up[0];

  if (ev.a <= today) {
    label.textContent = "HAPPENING";
    num.textContent = "NOW";
  } else {
    var diff = Math.round((ev.a - today) / 86400000);

    label.textContent = "NEXT EVENT IN";

    num.textContent =
      diff + (diff === 1 ? " DAY" : " DAYS");
  }

  name.textContent = ev.t;
}

function renderTicker() {
  var up = upcomingList();

  var items = (up.length ? up : EVENTS)
    .slice(0, 6)
    .map(function (ev) {
      return "\u2605 " +
        MON[ev.a.getMonth()] + " " +
        pad(ev.a.getDate()) + " " +
        ev.t.toUpperCase() + " ";
    })
    .join(" ");

  document.getElementById("ticker").textContent =
    items + "   " + items + "   ";
}

/* ---------- PLANNER VIEW ---------- */




function savedEvents() {
  return EVENTS.filter(function (ev) {
    return isSaved(ev.id);
  });
}

function renderPlanner() {
  var list = document.getElementById("plist");

  list.textContent = "";

  var evs = savedEvents();

  document.getElementById("pl-num").textContent =
    String(evs.length);

  var nxt = evs.filter(function (ev) {
    return ev.b >= today;
  })[0];

  document.getElementById("pl-next").textContent =
    nxt
      ? "Next: " + nxt.t
      : (evs.length
          ? "All saved events are over."
          : "Nothing saved yet.");

  document.getElementById("copyAll").disabled = !evs.length;
  document.getElementById("clearAll").disabled = !evs.length;

  if (!evs.length) {
    var e = mk("div", "empty");

    e.appendChild(
      mk(
        "span",
        null,
        "Your planner is empty. Save events from the calendar and they show up here."
      )
    );

    var b = mk("button", "chip big", "Browse the calendar");

    b.type = "button";
    b.dataset.view = "home";
    b.style.setProperty("--c", "#c6ff3d");

    e.appendChild(b);
    list.appendChild(e);

    return;
  }

  evs.forEach(function (ev) {
    list.appendChild(eventCard(ev, "planner"));
  });
}

function updateBadge() {
  document.getElementById("badge").textContent =
    String(savedEvents().length);
}

function renderAll() {
  renderChips();
  renderGrid();
  renderList();
  renderPlanner();
  updateBadge();
}

/* ---------- ROUTING ---------- */

function currentView() {
  var h = (location.hash || "").replace("#", "");

  return VIEWS.indexOf(h) >= 0 ? h : "home";
}

function route() {
  var v = currentView();

  VIEWS.forEach(function (name) {
    document.getElementById("view-" + name).hidden =
      name !== v;
  });

  document.querySelectorAll(".nav .chip").forEach(function (b) {
    if (b.dataset.view === v) {
      b.setAttribute("aria-current", "page");
    } else {
      b.removeAttribute("aria-current");
    }
  });





  var names = {
    home: "EVENTS\\2026-27.CAL",
    planner: "PLANNER\\MY-PICKS.LST",
    submit: "NEW\\SUBMIT-EVENT.FRM"
  };

  document.getElementById("barTitle").textContent =
    "C:\\CAMPUS\\" + names[v];

  if (v === "planner") {
    renderPlanner();
  }

  try {
    window.scrollTo(0, 0);
  } catch (e) {}
}

function go(view) {
  if (
    currentView() === view &&
    location.hash === "#" + view
  ) {
    route();
    return;
  }

  location.hash = view;
}

/* ---------- SUBMIT FORM ---------- */



function fmtTime(t) {
  var p = t.split(":").map(Number);

  var h = p[0];
  var ap = h >= 12 ? "PM" : "AM";

  h = h % 12;

  if (h === 0) {
    h = 12;
  }

  return h + ":" + pad(p[1]) + " " + ap;
}

function setErr(id, msg) {
  document.getElementById("e-" + id).textContent = msg || "";
}

function validateForm() {
  var title = document.getElementById("f-title").value.trim();
  var date = document.getElementById("f-date").value;
  var time = document.getElementById("f-time").value;
  var venue = document.getElementById("f-venue").value.trim();
  var cat = document.getElementById("f-cat").value;

  var ok = true;

  setErr("title", "");
  setErr("date", "");
  setErr("time", "");
  setErr("venue", "");
  setErr("cat", "");

  if (title.length < 3) {
    setErr("title", "Enter an event name of at least 3 letters.");
    ok = false;
  }

  if (!date) {
    setErr("date", "Pick a date.");
    ok = false;
  } else if (pd(date) < today) {
    setErr("date", "Pick today or a later date.");
    ok = false;
  }

  if (!time) {
    setErr("time", "Pick a start time.");
    ok = false;
  }

  if (venue.length < 2) {
    setErr("venue", "Enter where it happens.");
    ok = false;
  }

  if (!CATS[cat]) {
    setErr("cat", "Choose a type.");
    ok = false;
  }

  return ok;
}

function resetForm() {
  document.getElementById("evForm").reset();

  ["title", "date", "time", "venue", "cat"].forEach(function (k) {
    setErr(k, "");
  });

  document.getElementById("fs-num").textContent = "READY";
}

var lastAdded = null;

function onSubmit(e) {
  e.preventDefault();

  if (!validateForm()) {
    document.getElementById("fs-num").textContent = "CHECK";

    var firstErr = document.querySelector(".err:not(:empty)");

    if (firstErr) {
      var inp = firstErr.parentNode.querySelector(
        "input,select,textarea"
      );

      if (inp) {
        inp.focus();
      }
    }

    return;
  }

  var rec = {
    s: document.getElementById("f-date").value,
    t: document.getElementById("f-title").value.trim(),
    c: document.getElementById("f-cat").value,
    time: fmtTime(document.getElementById("f-time").value),
    v: document.getElementById("f-venue").value.trim(),
    d: document.getElementById("f-desc").value.trim()
  };

  if (byId(rec.s + "|" + rec.t)) {
    setErr(
      "title",
      "An event with this name and date is already listed."
    );

    return;
  }

  mine.push({
    s: rec.s,
    t: rec.t,
    c: rec.c,
    time: rec.time,
    v: rec.v,
    d: rec.d
  });





  store(K_MINE, mine);

  rec.mine = true;

  EVENTS.push(prep(rec));

  sortEvents();
  computeMonths();
  buildMonthChips();

  lastAdded = rec;

  renderAll();

  document.getElementById("evForm").hidden = true;
  document.getElementById("doneBox").hidden = false;

  document.getElementById("doneText").textContent =
    rec.t + " is on the calendar for " +
    fmtDate(rec.a) + " at " + rec.time + ".";

  document.getElementById("fs-num").textContent = "DONE";

  toast("Event added to the calendar.");
}

/* ---------- EVENT LISTENERS ---------- */





function resetFilters() {
  state.cat = "all";
  state.month = "all";
  state.day = null;

  renderAll();
}

document.querySelector(".controls").addEventListener("click", function (e) {
  var b = e.target.closest(".chip");

  if (!b || !b.dataset.group) {
    return;
  }

  state[b.dataset.group] = b.dataset.val;

  if (b.dataset.group === "month") {
    state.day = null;

    if (b.dataset.val !== "all") {
      state.gridMonth = b.dataset.val;
    }
  }

  renderAll();
});





document.getElementById("resetBtn").addEventListener(
  "click",
  resetFilters
);

document.getElementById("grid").addEventListener("click", function (e) {
  var c = e.target.closest(".day.has");

  if (!c) {
    return;
  }

  state.day =
    state.day === c.dataset.key
      ? null
      : c.dataset.key;

  renderAll();
});







function onListClick(e) {
  var b = e.target.closest("button");

  if (!b) {
    return;
  }

  if (b.dataset.view) {
    go(b.dataset.view);
    return;
  }

  var act = b.dataset.act;

  if (act === "reset") {
    resetFilters();
    return;
  }

  var ev = b.dataset.id ? byId(b.dataset.id) : null;

  if (!ev) {
    return;
  }

  if (act === "save") {
    var i = saved.indexOf(ev.id);

    if (i >= 0) {
      saved.splice(i, 1);
      toast("Removed from your planner.");
    } else {
      saved.push(ev.id);
      toast("Saved to your planner.");
    }

    store(K_SAVED, saved);

    renderAll();
  } else if (act === "copy") {
    copyText(detailsText(ev), "Event details copied.");
  }
}

document.getElementById("list").addEventListener(
  "click",
  onListClick
);

document.getElementById("plist").addEventListener(
  "click",
  onListClick
);

document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-view]");

  if (
    b &&
    b.tagName === "BUTTON" &&
    (b.closest(".nav") || b.closest("#view-planner .btnrow"))
  ) {
    go(b.dataset.view);
  }
});









document.getElementById("copyAll").addEventListener("click", function () {
  var evs = savedEvents();

  if (!evs.length) {
    return;
  }

  copyText(
    "MY CAMPUS SCHEDULE\n\n" +
    evs.map(detailsText).join("\n\n"),
    "Schedule copied."
  );
});








var clearTimer = null;

document.getElementById("clearAll").addEventListener("click", function () {
  var btn = this;

  if (btn.dataset.armed === "1") {
    clearTimeout(clearTimer);

    btn.dataset.armed = "0";
    btn.textContent = "Clear planner";

    saved = [];

    store(K_SAVED, saved);

    renderAll();
    toast("Planner cleared.");
  } else {
    btn.dataset.armed = "1";
    btn.textContent = "Tap again to clear";

    clearTimer = setTimeout(function () {
      btn.dataset.armed = "0";
      btn.textContent = "Clear planner";
    }, 3000);
  }
});







var sel = document.getElementById("f-cat");

sel.appendChild(new Option("Choose a type", ""));

Object.keys(CATS).forEach(function (k) {
  sel.appendChild(new Option(CATS[k].label, k));
});

document.getElementById("f-date").min = key(
  today.getFullYear(),
  today.getMonth(),
  today.getDate()
);

document.getElementById("evForm").addEventListener(
  "submit",
  onSubmit
);

document.getElementById("fReset").addEventListener(
  "click",
  resetForm
);

document.getElementById("addAnother").addEventListener("click", function () {
  resetForm();

  document.getElementById("doneBox").hidden = true;
  document.getElementById("evForm").hidden = false;

  document.getElementById("f-title").focus();
});

document.getElementById("seeIt").addEventListener("click", function () {
  if (lastAdded) {
    state.cat = "all";
    state.day = null;

    var k =
      lastAdded.a.getFullYear() + "-" +
      pad(lastAdded.a.getMonth() + 1);

    state.month = k;
    state.gridMonth = k;
  }

  document.getElementById("doneBox").hidden = true;
  document.getElementById("evForm").hidden = false;

  resetForm();
  renderAll();
  go("home");
});


/* ---------- STUDENT DEMO LOGIN ---------- */
var STUDENT_KEY = "cc2k-student-profile";
function getStudent() {
  try { return JSON.parse(localStorage.getItem(STUDENT_KEY) || "null"); }
  catch (e) { return null; }
}
function showStudentApp(profile) {
  document.getElementById("studentGate").hidden = true;
  document.querySelector(".nav").hidden = false;
  document.getElementById("view-home").hidden = false;
  document.getElementById("studentPill").textContent = profile.name + " · " + profile.dept;
  document.getElementById("welcomeLine").textContent =
    "Hey " + profile.name.split(" ")[0] + "! Discover campus events, workshops, fests and opportunities picked for students.";
  document.getElementById("barTitle").textContent = "C:\\\\CAMPUS\\\\STUDENT-PORTAL";
  go("home");
}
document.getElementById("studentLogin").addEventListener("submit", function(e) {
  e.preventDefault();
  var profile = {
    name: document.getElementById("studentName").value.trim(),
    email: document.getElementById("studentEmail").value.trim(),
    dept: document.getElementById("studentDept").value,
    year: document.getElementById("studentYear").value
  };
  if (profile.name.length < 2 || !profile.email || !profile.dept || !profile.year) return;
  localStorage.setItem(STUDENT_KEY, JSON.stringify(profile));
  showStudentApp(profile);
  toast("Welcome to Campus Cal, " + profile.name.split(" ")[0] + "!");
});
document.getElementById("logoutBtn").addEventListener("click", function() {
  localStorage.removeItem(STUDENT_KEY);
  document.querySelector(".nav").hidden = true;
  VIEWS.forEach(function(name) { document.getElementById("view-" + name).hidden = true; });
  document.getElementById("studentGate").hidden = false;
  location.hash = "";
  document.getElementById("studentLogin").reset();
  toast("You have logged out.");
});

/* ---------- INITIALIZATION ---------- */







window.addEventListener("hashchange", route);

buildCatChips();
buildMonthChips();

renderCountdown();
renderTicker();
renderAll();
route();