const names = [
  "The Packet Crypt",
  "The Switching Forge",
  "The Operations Citadel",
  "The Firewall Keep",
  "The Broken Network",
  "The Last Hop",
];
const skills = [
  "Networking concepts",
  "Network implementation",
  "Network operations",
  "Network security",
  "Network troubleshooting",
  "Mixed final · 25 questions",
];
const colors = [
  "#73fad2",
  "#ffac61",
  "#7cbfff",
  "#c79bff",
  "#ff8195",
  "#f4d27e",
];
const enemies = [
  "The Encapsulator",
  "The Loop Warden",
  "The Timekeeper",
  "The Gatekeeper",
  "The Fault Collector",
  "The Null King",
];
const taunts = [
  "Count the bits. I can wait.",
  "You look a little lost. Again.",
  "Did you save a backup?",
  "I checked the guest list twice.",
  "Have you tried reading the logs?",
  "One more hop. How hard could it be?",
];
const main = document.querySelector("main"),
  nav = document.querySelector("nav");
const key = "netquest.v1",
  empty = () => ({
    best: [0, 0, 0, 0, 0],
    history: {},
    xp: 0,
    runs: [],
    finals: [],
    seen: [],
    quiet: false,
  });
let s = empty(),
  page = "Dungeons",
  timer,
  run = null,
  storage = true;
try {
  Object.assign(s, JSON.parse(localStorage.getItem(key)));
} catch {
  storage = false;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    storage = false;
  }
}
function shuffle(list) {
  let a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function safe(t) {
  return String(t)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function btn(label, action, cls = "") {
  return (
    '<button class="' +
    cls +
    '" onclick="' +
    action +
    '">' +
    label +
    "</button>"
  );
}
function bar(p) {
  return '<div class="track"><i style="width:' + p + '%"></i></div>';
}
const cleared = () => s.best.filter((x) => x >= 80).length;
const openFinal = () => cleared() === 5 && !s.retry;
const domain = (i) => Number(bank[i].o[0]) - 1;
const reviewLink = (q) =>
  btn("Review " + q.o, "showReview(" + bank.indexOf(q) + ")", "link");
function compareChoices(q, selected) {
  if (!q.alternatives) return "";
  const choices = q.wrong
    .slice()
    .sort((a, b) => Number(b === selected) - Number(a === selected));
  return (
    "<h3>Why the other choices don’t fit</h3>" +
    choices
      .map(
        (choice) =>
          '<details class="alternative" ' +
          (choice === selected ? "open" : "") +
          "><summary>" +
          safe(choice) +
          "</summary><p>" +
          safe(q.alternatives[choice]) +
          "</p>" +
          definitionList(
            termsIn(
              choice === "A" ? choice : choice + " " + q.alternatives[choice],
              q.q,
            ),
          ) +
          "</details>",
      )
      .join("")
  );
}
function answerLine(q) {
  return (
    '<div class="answerLine">Correct answer: <strong class="good">' +
    safe(q.a) +
    "</strong></div>"
  );
}
function showReview(i, practice = false, selected = null, saved = null) {
  if (run?.final && !run.done) return;
  const dialog = document.getElementById("review");
  const q = bank[i],
    h = s.history[i],
    answer = saved ?? run?.answers.find((x) => x.i === i);
  const value = answer?.value ?? h?.value,
    ok = answer?.ok ?? h?.last;
  const note = studyFor(i, q);
  const refs = note.refs.map((id) => studyReferences[id]);
  const external = (url, label) =>
    '<a href="' +
    safe(url) +
    '" target="_blank" rel="noopener noreferrer">' +
    safe(label) +
    " ›</a>";
  let source =
    q.src === 7
      ? "IANA port assignments"
      : q.src === 14
        ? "Wireshark display filters"
        : "RFC " + sources[q.src].match(/rfc(\d+)/i)?.[1];
  if (q.src !== 2 && !refs.some(([, url]) => url === sources[q.src]))
    refs.push([source, sources[q.src]]);
  dialog.style.setProperty("--c", colors[domain(i)]);
  dialog.innerHTML =
    '<aside><div class="tag">Review / ' +
    q.o +
    " · " +
    topics[q.o] +
    (saved ? " · Run #" + saved.number : "") +
    "</div>" +
    btn("Close", "this.closest(&quot;dialog&quot;).close()", "link") +
    '</aside><div class="response"><small>Question · ' +
    (ok ? "Correct" : value === "Unanswered" ? "Unanswered" : "Missed") +
    '</small><h2 id="reviewTitle">' +
    safe(q.q) +
    "</h2>" +
    answerLine(q) +
    (ok || value === "Unanswered"
      ? ""
      : '<div class="yourAnswer">Your answer: <strong class="bad">' +
        safe(value ?? "Previous answer unavailable") +
        "</strong></div>") +
    "</div>" +
    (selected ? compareChoices(q, selected) : "") +
    reviewTerms(
      q.q,
      q.a,
      note,
      q.why,
      !ok && q.wrong.includes(value) ? value : "",
    ) +
    "<h2>" +
    safe(note.title) +
    "</h2>" +
    '<p class="concept">' +
    safe(note.info) +
    "</p>" +
    '<div class="example"><h3>In practice</h3><p>' +
    safe(note.example) +
    "</p></div>" +
    (selected ? "" : compareChoices(q, null)) +
    '<details class="field"><summary>Cheat sheet · ' +
    fieldTitle(q.o) +
    "</summary>" +
    quick(q.o) +
    "</details>" +
    '<hr><h3>Sources</h3><small>Open in a new tab</small><div class="resources">' +
    refs.map(([label, url]) => external(url, label)).join("") +
    "</div>" +
    (practice
      ? btn(
          "Try again",
          "this.closest(&quot;dialog&quot;).close();review(" + i + ")",
          "primary",
        )
      : btn(
          "Back to " + (run.done ? "results" : "question"),
          "this.closest(&quot;dialog&quot;).close()",
          "primary",
        ));
  window.gameSound?.("open");
  dialog.showModal();
  dialog.scrollTop = 0;
}
function scene(d) {
  return (
    '<div class="scene" data-d="' +
    d +
    '"><canvas data-d="' +
    d +
    '"></canvas><div class="reveal"><canvas></canvas></div><canvas class="sprite"></canvas></div>'
  );
}
function view(html, d = 0, boss = false) {
  clearInterval(timer);
  document.body.classList.toggle("quiet", s.quiet);
  document.body.style.setProperty("--c", colors[d]);
  let blocked = run?.final && !run.done;
  nav.innerHTML =
    btn(
      '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 0 30 8v16l-7 4V12l-7-4-7 4v8l7 4v-9l5 3v12l-5 2L2 24V8z"/></svg>NetQuest',
      "go(4)",
      "logo",
    ) +
    ["Menu", "Study", "Dungeons", "Progress", "Settings"]
      .map((n, i) =>
        btn(n, "go(" + [4, 3, 0, 1, 2][i] + ")", page === n ? "active" : ""),
      )
      .join("") +
    '<span class="xp">✦ ' +
    s.xp +
    " XP</span>";
  if (blocked)
    nav.querySelectorAll("button").forEach((b) => (b.disabled = true));
  window.mountSound?.();
  document.querySelector("footer").hidden = blocked;
  document.querySelector("footer").style.display = blocked ? "none" : "";
  main.innerHTML =
    (storage
      ? ""
      : '<p class="bad">Browser storage is unavailable. Progress will last only for this tab.</p>') +
    html;
  main
    .querySelectorAll("canvas:not(.sprite):not(.reveal canvas)")
    .forEach((c) => paint(c, Number(c.dataset.d ?? d), boss));
  main
    .querySelectorAll(".scene")
    .forEach((c) => revealArt(c, +c.dataset.d, s.seen[+c.dataset.d]));
  window.scrollTo(0, 0);
  if (blocked) {
    tick();
    if (!run.done) timer = setInterval(tick, 500);
  }
}
function go(i) {
  if (run && !run.done && run.final) return;
  if (
    run &&
    !run.done &&
    !run.review &&
    !confirm(
      "Leave this run? Your answers stay in Progress. The next run starts at room one.",
    )
  )
    return;
  run = null;
  page = ["Dungeons", "Progress", "Settings", "Study", "Menu"][i];
  [home, stats, settings, library, titleScreen][i]();
}
const elites = [
  "The Fragment",
  "The Relay",
  "The Clock Thief",
  "The Sentinel",
  "The Glitch",
];
const threats = [
  "Missing a piece?",
  "Let’s see what gets through.",
  "You’re running late.",
  "Name and purpose.",
  "Works on my end.",
];

// Coverage counts distinct answered IDs, independently of rank and scheduling.
function coverage(d) {
  const pool = bank
    .map((_, i) => i)
    .filter((i) => (d === 5 ? bank[i].hard : domain(i) === d));
  const count = pool.filter((i) => s.history[i]?.n > 0).length;
  const pct = Math.round((count * 100) / pool.length);
  return (
    '<div class="coverage"><aside><small>' +
    (d === 5 ? "Final pool" : "Questions") +
    " · " +
    count +
    " / " +
    pool.length +
    "</small><small>" +
    pct +
    "% answered</small></aside>" +
    bar(pct) +
    "</div>"
  );
}
function encounter(r) {
  if (r.review || r.final) return null;
  if (r.room === 5)
    return { max: 2, name: elites[r.d], line: threats[r.d], type: "Elite" };
  if (r.room === 10)
    return { max: 3, name: enemies[r.d], line: taunts[r.d], type: "Boss" };
  return null;
}
function health(r) {
  const foe = encounter(r);
  if (!foe) return "";
  const left = foe.max - r.hits;
  return (
    '<div class="enemy" aria-live="polite"><aside><div><span class="tag">' +
    foe.type +
    " / </span><b>" +
    foe.name +
    "</b></div><b>" +
    left +
    " / " +
    foe.max +
    ' HP</b></aside><div class="segments" role="meter" aria-label="' +
    foe.name +
    ' health" aria-valuemin="0" aria-valuemax="' +
    foe.max +
    '" aria-valuenow="' +
    left +
    '">' +
    Array.from(
      { length: foe.max },
      (_, i) => '<i class="' + (i < left ? "lit" : "") + '"></i>',
    ).join("") +
    "</div><small>" +
    (left ? "“" + foe.line + "”" : "Defeated") +
    "</small></div>"
  );
}
function advance() {
  const r = run;
  if (!r.locked || r.done) return;
  r.locked = false;
  if (!r.hp || (r.room === 10 && r.hits === 3)) return finish();
  const foe = encounter(r);
  if (!foe || r.hits === foe.max) {
    r.room++;
    r.hits = 0;
  }
  route();
}

function home() {
  view(
    '<aside><div><div class="tag">Campaign / Network+ N10-009</div><h1>Choose a dungeon</h1></div><div class="row"><b>' +
      cleared() +
      ' / 5 conquered</b></div></aside><p>Beat each boss with at least 80% accuracy for the run. Five keys unlock The Last Hop.</p><div class="grid">' +
      names
        .map((n, d) => {
          let final = d === 5,
            p = final ? cleared() * 20 : s.best[d];
          return (
            '<button class="card" style="--c:' +
            colors[d] +
            '" onclick="intro(' +
            d +
            ')">' +
            scene(d) +
            '<span class="num">' +
            (final ? "Final" : "0" + (d + 1)) +
            "</span>" +
            (final || p >= 80
              ? '<span class="badge">' +
                (final
                  ? openFinal()
                    ? "Open"
                    : s.retry
                      ? "Review due"
                      : "Locked"
                  : "✓ Conquered") +
                "</span>"
              : "") +
            '<div class="info"><span class="arrow">›</span><h2>' +
            n +
            "</h2><p>" +
            skills[d] +
            '</p><div class="row">' +
            bar(p) +
            "<small>" +
            (final ? cleared() + " / 5 keys" : "Best " + p + "%") +
            "</small></div>" +
            coverage(d) +
            "</div></button>"
          );
        })
        .join("") +
      "</div>",
  );
}
function intro(d) {
  let final = d === 5;
  view(
    '<div class="hero">' +
      btn("← Dungeons", "home()", "link") +
      '<div class="panel preview" style="padding:0">' +
      scene(d) +
      '<div class="info"><div class="tag">' +
      skills[d] +
      "</div><h1>" +
      names[d] +
      "</h1><h3>" +
      enemies[d] +
      "</h3><p>“" +
      taunts[d] +
      "”</p><hr>" +
      (final
        ? "<p>25 questions. 25 minutes. One attempt at a time. The clock keeps running if you close the tab. Unanswered questions count as misses.</p><p>Score 20 or more to win. You’ll get explanations after the fight. This is a NetQuest practice grade. CompTIA uses its own scaled score.</p>" +
          (openFinal()
            ? btn("Start timed final", "start(5)", "primary")
            : s.retry
              ? "<p>Get one question right in a training dungeon to try again.</p>"
              : "<p>Earn all five keys first.</p>")
        : "<p>10 rooms · 3 hearts · 1 key</p><p>Room 5 takes two correct answers. Beat the elite to heal one heart or gain a blue shield heart at full health.</p><p>Room 10 takes three correct answers. Each miss costs a shield or a heart. Defeat the boss with at least 80% accuracy across the run to earn your key.</p>" +
          btn("Enter dungeon", "start(" + d + ")", "primary")) +
      "</div></div></div>",
    d,
    false,
  );
}
function candidates(d, hard = false) {
  let ids = shuffle(
    bank
      .map((_, i) => i)
      .filter((i) => domain(i) === d && bank[i].hard === hard),
  );
  return ids.sort((a, b) => priority(a) - priority(b));
}
function priority(i) {
  let h = s.history[i];
  return !h ? 0 : h.due <= Date.now() ? -1 : 1;
}
function start(d) {
  if (d === 5 && !openFinal()) return;
  run = {
    d,
    final: d === 5,
    room: 1,
    hits: 0,
    number: (s.runs.at(-1)?.number ?? 0) + 1,
    started: Date.now(),
    hp: 3,
    shield: 0,
    answers: [],
    score: 0,
    done: false,
  };
  if (run.final) {
    run.list = shuffle(
      [6, 5, 5, 3, 6].flatMap((count, k) =>
        candidates(k, true).slice(0, count),
      ),
    );
    run.end = Date.now() + 1500000;
    s.active = run;
    save();
    ask(run.list[0]);
  } else {
    snapshot(run);
    save();
    route();
  }
}
function route() {
  let { d, answers, room } = run;
  const foe = encounter(run);
  let ids = candidates(d, room === 10).filter(
    (i) => !answers.some((x) => x.i === i),
  );
  let groups = [...new Set(ids.map((i) => bank[i].o))];
  let options = groups.map((o) => {
    let pool = ids.filter((i) => bank[i].o === o);
    if (answers.some((x) => bank[x.i].generated && bank[x.i].o === o))
      return pool.find((i) => !bank[i].generated) ?? pool[0];
    return pool[0];
  });
  options.sort(
    (a, b) =>
      answers.filter((x) => bank[x.i].o === bank[a].o).length -
      answers.filter((x) => bank[x.i].o === bank[b].o).length,
  );
  if (room === 10 || (foe && answers.some((x) => x.room === room)))
    return ask(options[0]);
  view(
    '<div class="hero">' +
      hud() +
      '<div class="panel" style="padding:0"><canvas></canvas><div class="info"><div class="tag">' +
      names[d] +
      "</div><h2>" +
      (foe ? "Elite encounter · Pick your first question" : "Pick a path") +
      '</h2><div class="choices" data-sound="path">' +
      options
        .slice(0, 2)
        .map((i, k) =>
          btn(
            (k ? "› " : "‹ ") +
              topics[bank[i].o] +
              "<br><small>" +
              bank[i].o +
              " · " +
              (bank[i].wrong.length ? "Multiple choice" : "Short answer") +
              "</small>",
            "ask(" + i + ")",
          ),
        )
        .join("") +
      "</div><small>" +
      (room < 5
        ? "Elite in room 5 · Boss in room 10"
        : room === 5
          ? "Land two hits to earn a heart or shield."
          : "The boss waits in room 10. Land three hits to win.") +
      "</small></div></div></div>",
    d,
  );
}
function hud() {
  let r = run,
    n = r.final ? r.answers.length : (r.room ?? 1) - 1,
    total = r.final ? 25 : 10;
  return (
    "<aside><b>" +
    names[r.d] +
    (r.number ? " <small>· Run #" + r.number + "</small>" : "") +
    "</b>" +
    (r.final
      ? '<b id="clock"></b>'
      : '<b><span class="heart">' +
        "♥".repeat(r.hp) +
        "♡".repeat(3 - r.hp) +
        (r.shield
          ? '<span class="shield" role="img" aria-label="Shield ready" title="Blocks the next hit">♥</span>'
          : "") +
        "</span>" +
        "</b>") +
    '</aside><div class="row" style="margin:14px 0"><small>Room ' +
    Math.min(total, n + 1) +
    " / " +
    total +
    "</small>" +
    bar((n / total) * 100) +
    "</div>"
  );
}
function ask(i) {
  let q = bank[i],
    r = run,
    boss = r.final || r.room === 10;
  if (encounter(r) && !r.hits && r.answers.at(-1)?.room !== r.room)
    window.gameSound?.("encounter");
  if (boss && !s.seen[r.d]) {
    s.seen[r.d] = true;
    save();
  }
  r.i = i;
  r.locked = false;
  r.opts = shuffle([q.a, ...q.wrong]);
  view(
    '<div class="hero">' +
      hud() +
      (r.final
        ? '<div class="panel" style="padding:0"><canvas></canvas></div><h3>' +
          enemies[r.d] +
          " <small>“" +
          taunts[r.d] +
          "”</small></h3>"
        : encounter(r)
          ? '<div class="panel battle"><canvas></canvas>' + health(r) + "</div>"
          : "") +
      '<div class="panel"><div class="tag">' +
      (r.final ? "Final encounter" : q.o + " / " + topics[q.o]) +
      "</div><h2>" +
      safe(q.q) +
      "</h2>" +
      (q.wrong.length
        ? '<div class="choices" data-sound="answer">' +
          r.opts
            .map((x, j) => btn(safe(x), "submitAnswer(run.opts[" + j + "])"))
            .join("") +
          "</div>"
        : '<form class="row" data-sound="answer" onsubmit="submitAnswer(this.elements[0].value);return false"><input aria-label="Your answer" required autocomplete="off" placeholder="Your answer"><button class="primary">Submit</button></form>') +
      '<div id="result" aria-live="polite"></div></div>' +
      (r.final ? btn("End attempt", "giveUp()", "link") : "") +
      "</div>",
    r.d,
    boss,
  );
  if (encounter(r) && r.room === 5)
    paintElite(main.querySelector(".battle canvas"), r.d);
}
function tick() {
  let t = Math.ceil((run.end - Date.now()) / 1000);
  if (t <= 0) return finish();
  let clock = document.getElementById("clock");
  if (clock)
    clock.textContent =
      Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}
function giveUp() {
  if (confirm("Submit now? All remaining questions count as misses.")) finish();
}
function record(i, ok) {
  let h = (s.history[i] ??= {
    n: 0,
    right: 0,
    first: ok,
    streak: 0,
    delayed: 0,
    recalled: 0,
  });
  if (h.n && Date.now() >= h.due) {
    h.delayed++;
    h.recalled += +ok;
  }
  h.n++;
  h.right += +ok;
  h.last = ok;
  h.streak = ok ? h.streak + 1 : 0;
  h.due = Date.now() + [1, 3, 7, 14, 30][Math.min(4, h.streak)] * 86400000;
  if (ok) {
    s.xp += h.n === 1 ? 10 : 2;
    if (!run.final && !run.review) s.retry = false;
  }
}
function backToStats() {
  run = null;
  stats();
  if (journal.open)
    document.getElementById("entry" + journal.open)?.scrollIntoView();
}
function submitAnswer(value) {
  let r = run;
  if (r.locked || r.done || !value.trim()) return;
  if (r.final && Date.now() >= r.end) return finish();
  r.locked = true;
  let i = r.i,
    q = bank[i],
    ok = value.trim().toLowerCase() === q.a.toLowerCase();
  r.answers.push({ i, ok, room: r.room, value: value.slice(0, 120) });
  r.score += +ok;
  record(i, ok);
  s.history[i].value = value.slice(0, 120);
  if (r.final) {
    save();
    if (r.answers.length === 25) return finish();
    return ask(r.list[r.answers.length]);
  }
  let blocked = !ok && r.shield;
  if (blocked) r.shield = 0;
  else if (!ok) r.hp--;
  let message = "";
  const foe = encounter(r);
  window.gameSound?.(
    ok ? (foe && r.hits + 1 === foe.max ? "reward" : "correct") : "wrong",
  );
  if (foe) {
    if (ok) r.hits++;
    if (r.hits === foe.max && r.room === 5) {
      if (r.hp === 3) {
        r.shield = 1;
        message =
          "Elite defeated. Blue heart earned. Your next hit is blocked.";
      } else {
        r.hp++;
        message = "Elite defeated. One heart restored.";
      }
    } else if (r.hits === foe.max) message = "Boss defeated.";
    else if (r.hp)
      message =
        (foe.max - r.hits === 1
          ? "One more correct answer"
          : foe.max - r.hits + " correct answers left") +
        " to defeat " +
        foe.name +
        ".";
    main.querySelector(".enemy").outerHTML = health(r);
  }
  const ended = !r.hp || (r.room === 10 && r.hits === 3);
  if (!r.review) {
    if (ended) saveTraining(r);
    else snapshot(r);
  }

  save();
  main.querySelectorAll(".choices button").forEach((b, j) => {
    const choice = r.opts[j];
    b.disabled = choice === q.a || !q.alternatives;
    if (!b.disabled) {
      b.onclick = () => showReview(i, false, choice);
      b.setAttribute("aria-haspopup", "dialog");
      b.setAttribute("aria-label", "Why not " + choice + "?");
      b.insertAdjacentHTML("beforeend", "<br><small>Why not?</small>");
    }
    b.className = r.opts[j] === q.a ? "good" : r.opts[j] === value ? "bad" : "";
  });
  main.querySelector("form")?.remove();
  if (!r.review)
    main.querySelector(".hero aside").outerHTML =
      hud().split("</aside>")[0] + "</aside>";
  document.getElementById("result").innerHTML =
    '<h3 class="' +
    (ok ? "good" : "bad") +
    '">' +
    (ok
      ? "Correct"
      : r.review
        ? "Try again"
        : blocked
          ? "Shield used"
          : "Lost a heart") +
    " · " +
    safe(q.a) +
    "</h3><p>" +
    safe(q.why) +
    "</p>" +
    (message ? '<p class="battleNote">' + message + "</p>" : "") +
    "<aside>" +
    reviewLink(q) +
    (r.review
      ? btn("Progress", "backToStats()", "primary")
      : btn(
          ended
            ? "See results"
            : foe && r.hits < foe.max
              ? "Next question"
              : "Continue",
          "advance()",
          "primary",
        )) +
    "</aside>";
}
function finish() {
  let r = run;
  if (r.done) return;
  r.done = true;
  clearInterval(timer);
  let d = r.d,
    total = r.final ? 25 : r.answers.length,
    p = total ? Math.round((r.score * 100) / total) : 0,
    clearedBoss = r.room === 10 && r.hits === 3,
    won = p >= 80 && (r.final || clearedBoss);
  window.gameSound?.(won ? "win" : "loss");
  if (r.final) {
    s.finals.push(p);
    s.retry = !won;
    delete s.active;
    for (let i of r.list.slice(r.answers.length))
      r.answers.push({ i, ok: false, value: "Unanswered" });
    snapshot(r, won ? "Passed" : "Failed");
  } else if (!r.review && r.answers.length) saveTraining(r);
  save();
  let title = r.final
    ? p === 100
      ? "Perfect run"
      : p >= 96
        ? "Resounding win"
        : p >= 88
          ? "Solid win"
          : won
            ? "That was close"
            : "The Null King stands"
    : won
      ? "Dungeon conquered"
      : "Run ended";
  let line = r.final
    ? p === 100
      ? "Achievement unlocked · Zero packet loss"
      : p >= 96
        ? "“I had a speech ready.”"
        : p >= 88
          ? "“Fine. You can have the throne.”"
          : won
            ? "“Cutting it a little close, aren’t we?”"
            : "“Back to the maps. I’ll be here.”"
    : won
      ? "Key secured. Your best score is saved."
      : clearedBoss
        ? "Boss defeated. Reach 80% accuracy across the run for the key."
        : "Out of hearts. Your answers are saved in Progress.";
  let missed = r.answers.filter((x) => !x.ok),
    weak = missed.length ? domain(missed[0].i) : 0;
  view(
    '<div class="hero"><div class="panel ' +
      (p === 100 && r.final ? "win" : "") +
      '" style="padding:0"><div class="cut"><canvas></canvas>' +
      (p === 100 && r.final ? "<span>NETWORK RESTORED</span>" : "") +
      '</div><div class="info"><div class="tag">Run #' +
      r.number +
      " · NetQuest score · " +
      r.score +
      " / " +
      total +
      " · " +
      p +
      "%</div><h1>" +
      title +
      "</h1><p>" +
      line +
      "</p>" +
      (r.final && !won
        ? "<p>Answer one training question correctly to reopen the final.</p>" +
          btn("Study " + names[weak], "intro(" + weak + ")", "primary")
        : "") +
      " " +
      btn("Back to dungeons", "go(0)", "link") +
      "</div></div><h2>Answer review</h2>" +
      r.answers
        .map((x) => {
          let q = bank[x.i];
          return btn(
            '<b class="' +
              (x.ok ? "good" : "bad") +
              '">' +
              (x.ok ? "✓" : "×") +
              " " +
              q.o +
              "</b><div>" +
              safe(q.q) +
              answerLine(q) +
              "</div>" +
              "<span>Review ›</span>",
            "showReview(" + x.i + ")",
            "reviewRow",
          );
        })
        .join("") +
      "</div>",
    d,
    !won && s.seen[d] && !clearedBoss,
  );
}
// Store the submitted answers separately from the spaced review counters.
function snapshot(r, status = "Left early") {
  if (!r.number || r.review) return;
  const entry = {
    number: r.number,
    d: r.d,
    started: r.started,
    status,
    score: r.score,
    room: r.final ? Math.min(25, r.answers.length) : r.room,
    answers: r.answers.map((x) => [x.i, +x.ok, x.value, x.room]),
  };
  const prev = s.runs.at(-1);
  if (prev?.number === r.number) s.runs[s.runs.length - 1] = entry;
  else s.runs.push(entry);
}
function saveTraining(r) {
  const won = r.room === 10 && r.hits === 3;
  const accuracy = Math.round((100 * r.score) / r.answers.length);
  if (won || accuracy < 80) s.best[r.d] = Math.max(s.best[r.d], accuracy);
  snapshot(
    r,
    !won
      ? "Out of hearts"
      : accuracy >= 80
        ? "Conquered"
        : "Boss defeated · Below 80%",
  );
}
const journal = { sort: "new", d: "all", page: 0, open: 0, missed: false };
function runHistory() {
  return (
    '<section id="journal"><h2>Run history</h2><p>Pick a run to review its answers. Practice retries stay separate.</p><div class="filters"><label>Dungeon<select id="domainFilter" onchange="filterRuns(\'d\',this.value)"><option value="all">All dungeons</option>' +
    names
      .map((n, i) => '<option value="' + i + '">' + n + "</option>")
      .join("") +
    '</select></label><label>Sort by<select id="sortRuns" onchange="filterRuns(\'sort\',this.value)"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="high">Highest accuracy</option><option value="low">Lowest accuracy</option></select></label></div><div id="runList"></div></section>'
  );
}
function filterRuns(k, value) {
  journal[k] = value;
  if (k !== "page") journal.page = 0;
  journal.open = 0;
  drawRuns();
}
function openRun(n) {
  journal.open = journal.open === n ? 0 : n;
  journal.missed = false;
  drawRuns();
  const trigger = document.getElementById("entry" + n);
  trigger.focus({ preventScroll: true });
  trigger.scrollIntoView({ block: "nearest" });
}
function drawRuns() {
  const j = journal;
  document.getElementById("domainFilter").value = j.d;
  document.getElementById("sortRuns").value = j.sort;
  const items = s.runs.filter((x) => j.d === "all" || x.d === Number(j.d));
  const ratio = (x) => (x.answers.length ? x.score / x.answers.length : -1);
  items.sort(
    (a, b) =>
      ({
        new: b.number - a.number,
        old: a.number - b.number,
        high: ratio(b) - ratio(a),
        low: ratio(a) - ratio(b),
      })[j.sort] || b.number - a.number,
  );
  const pages = Math.ceil(items.length / 6);
  const rows = items
    .slice(j.page * 6, j.page * 6 + 6)
    .map((x) => {
      const expanded = j.open === x.number;
      const when = new Date(x.started).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
      const count = x.answers.length;
      const missed = count - x.score;
      const result = count
        ? x.score + " / " + count + " · " + Math.round(ratio(x) * 100) + "%"
        : "No answers";
      const buttons = expanded
        ? x.answers
            .map(([i, ok, v, room], k) => {
              if (j.missed && ok) return "";
              const stage =
                x.d === 5
                  ? "Final"
                  : room === 5
                    ? "Elite"
                    : room === 10
                      ? "Boss"
                      : "Room " + room;
              return (
                '<button class="reviewRow" onclick="pastAnswer(' +
                x.number +
                "," +
                k +
                ')"><b class="' +
                (ok ? "good" : "bad") +
                '">' +
                (ok ? "✓" : "×") +
                " " +
                (k + 1) +
                "</b><div><small>" +
                stage +
                " · " +
                bank[i].o +
                "</small><br>" +
                safe(bank[i].q) +
                answerLine(bank[i]) +
                "</div><span>Review ›</span></button>"
              );
            })
            .join("")
        : "";
      return (
        '<article style="--c:' +
        colors[x.d] +
        '"><button id="entry' +
        x.number +
        '" class="runEntry" aria-expanded="' +
        expanded +
        '" onclick="openRun(' +
        x.number +
        ')"><div><div class="tag">Run #' +
        x.number +
        " · " +
        when +
        "</div>" +
        names[x.d] +
        "<br><small>" +
        x.status +
        (x.status === "Left early" || x.status === "Out of hearts"
          ? " · Room " + x.room
          : "") +
        "</small></div><div>" +
        result +
        " <span>" +
        (expanded ? "−" : "+") +
        "</span></div></button>" +
        (expanded && count
          ? '<div class="runBody"><aside><small>' +
            missed +
            " missed</small>" +
            (missed
              ? btn(
                  j.missed ? "Show all answers" : "Misses only",
                  "journal.missed=!journal.missed;drawRuns()",
                  "link",
                )
              : "") +
            "</aside>" +
            buttons +
            "</div>"
          : "") +
        "</article>"
      );
    })
    .join("");
  document.getElementById("runList").innerHTML =
    (rows ||
      "<p>" +
        (s.runs.length
          ? "No runs in this dungeon yet."
          : "Your next run will appear here. Previous question stats are still above.") +
        "</p>") +
    (pages > 1
      ? "<aside>" +
        (j.page
          ? btn("Previous", "filterRuns(\'page\'," + (j.page - 1) + ")", "link")
          : "<span></span>") +
        "<small>Page " +
        (j.page + 1) +
        " / " +
        pages +
        "</small>" +
        (j.page < pages - 1
          ? btn("Next", "filterRuns(\'page\'," + (j.page + 1) + ")", "link")
          : "<span></span>") +
        "</aside>"
      : "");
}
function pastAnswer(number, k) {
  const [i, ok, value] = s.runs.find((x) => x.number === number).answers[k];
  showReview(i, true, null, { ok, value, number });
}

function stats() {
  const pct = (a, b) => (b ? Math.round((100 * a) / b) + "%" : "No attempts");
  let list = Object.entries(s.history);
  let due = list.filter(([i, h]) => h.due <= Date.now());
  view(
    '<div class="tag">Study dashboard</div><h1>Progress</h1><p>' +
      s.xp +
      " XP · " +
      list.length +
      " unique questions answered · " +
      due.length +
      " due for review</p>" +
      (due.length
        ? btn("Practice a due question", "review(" + due[0][0] + ")", "primary")
        : "") +
      '<p>Coverage counts each question once, right or wrong. The final pool includes the boss questions from all five dungeons.</p><div class="grid">' +
      names
        .slice(0, 5)
        .map((n, d) => {
          let a = list.filter(([i]) => domain(i) === d).map((x) => x[1]),
            sum = (k) => a.reduce((v, h) => v + Number(h[k]), 0);
          return (
            '<div class="panel" style="--c:' +
            colors[d] +
            ';margin:0"><div class="tag">' +
            skills[d] +
            "</div><h2>" +
            n +
            "</h2><p>First try · " +
            pct(sum("first"), a.length) +
            " (" +
            a.length +
            " seen)<br>All answers · " +
            pct(sum("right"), sum("n")) +
            "<br>Delayed recall · " +
            pct(sum("recalled"), sum("delayed")) +
            "</p>" +
            bar(s.best[d]) +
            "<small>Best run · " +
            s.best[d] +
            "%</small>" +
            coverage(d) +
            "</div>"
          );
        })
        .join("") +
      '<div class="panel" style="margin:0"><div class="tag">Final attempts</div><h2>The Last Hop</h2><p>' +
      (s.finals.length
        ? s.finals
            .slice(-8)
            .map((x) => x + "%")
            .join(" · ")
        : "No attempts") +
      "</p>" +
      coverage(5) +
      (s.finals.includes(100) ? "✦ Zero packet loss" : "") +
      "</div></div>" +
      runHistory(),
  );
  drawRuns();
}
function review(i) {
  run = { d: domain(i), hp: 3, answers: [], score: 0, review: true };
  ask(i);
  main.querySelector(".hero .row").innerHTML =
    "<small>Single question review</small>";
}
function settings() {
  view(
    '<div class="hero"><h1>Settings</h1><div class="panel">' +
      (window.trackPicker
        ? "<h2>Music</h2>" +
          window.trackPicker() +
          "<p>Use the speaker in the top bar for volume and mute.</p><hr>"
        : "") +
      "<h2>Display</h2>" +
      btn("Reduced motion · " + (s.quiet ? "On" : "Off"), "motion()") +
      "<hr><h2>Save data</h2><p>This browser stores your progress on this device. Clearing site data removes it. Download a copy for your records.</p>" +
      btn("Download progress", "download()") +
      '</div><p>Independent practice for <a href="https://www.comptia.org/en-us/certifications/network/">CompTIA Network+ V9</a>. Your game score cannot predict a scaled exam result.</p></div>',
  );
}
function motion() {
  s.quiet = !s.quiet;
  save();
  settings();
}
function download() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }),
  );
  a.download = "netquest.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const topics = {
  1.1: "OSI model",
  1.2: "Appliances",
  1.3: "Cloud",
  1.4: "Protocols",
  1.5: "Media",
  1.6: "Topology",
  1.7: "IPv4",
  1.8: "Modern networks",
  2.1: "Routing",
  2.2: "Switching",
  2.3: "Wi-Fi",
  2.4: "Installation",
  3.1: "Documentation",
  3.2: "Monitoring",
  3.3: "Recovery",
  3.4: "IP services",
  3.5: "Access",
  4.1: "Security basics",
  4.2: "Threats",
  4.3: "Controls",
  5.1: "Methodology",
  5.2: "Physical faults",
  5.3: "Network services",
  5.4: "Performance",
  5.5: "Tools",
};
if (s.active) {
  run = s.active;
  run.number ??= (s.runs.at(-1)?.number ?? 0) + 1;
  run.started ??= run.end - 1500000;
  ask(run.list[run.answers.length]);
} else if (location.hash === "#study") go(3);
else titleScreen();
