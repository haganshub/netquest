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
          "<details " +
          (choice === selected ? "open" : "") +
          "><summary>" +
          safe(choice) +
          "</summary><p>" +
          safe(q.alternatives[choice]) +
          "</p></details>",
      )
      .join("")
  );
}
function showReview(i, practice = false, selected = null) {
  if (run?.final && !run.done) return;
  const dialog = document.getElementById("review");
  const q = bank[i],
    h = s.history[i],
    answer = run?.answers.find((x) => x.i === i);
  const value = answer?.value ?? h?.value,
    ok = answer?.ok ?? h?.last;
  const lesson = q.lesson
    .split("/")
    .filter(Boolean)
    .pop()
    .replace(/-n10-009(-2)?$/, "")
    .replaceAll("-", " ");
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
  dialog.style.setProperty("--c", colors[domain(i)]);
  dialog.innerHTML =
    '<aside><div class="tag">Review / ' +
    q.o +
    " · " +
    topics[q.o] +
    "</div>" +
    btn("Close", "this.closest(&quot;dialog&quot;).close()", "link") +
    '</aside><h2 id="reviewTitle">' +
    safe(q.q) +
    "</h2>" +
    '<div class="response">' +
    (ok
      ? ""
      : '<small>Your answer</small><p class="bad">' +
        safe(value ?? "Previous answer unavailable") +
        "</p>") +
    "<small>" +
    (ok ? "Your answer · Correct" : "Correct answer") +
    '</small><h3 class="good">' +
    safe(q.a) +
    "</h3></div>" +
    "<h3>Why it works</h3><p>" +
    safe(q.why) +
    "</p>" +
    compareChoices(q, selected) +
    '<hr><h3>More on this topic</h3><small>These links open in a new tab.</small><div class="resources">' +
    external(
      q.lesson,
      "Professor Messer · " + lesson.replace(/^./, (c) => c.toUpperCase()),
    ) +
    (q.src === 2 ? "" : external(sources[q.src], source)) +
    (q.o === "1.7"
      ? external(
          "https://www.practicalnetworking.net/stand-alone/subnetting-mastery/",
          "Practical Networking · Subnetting",
        )
      : external(
          "https://www.comptia.org/en-us/certifications/network/",
          "CompTIA · Exam overview",
        )) +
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
      "go(0)",
      "logo",
    ) +
    ["Dungeons", "Progress", "Settings"]
      .map((n, i) => btn(n, "go(" + i + ")", page === n ? "active" : ""))
      .join("") +
    '<span class="xp">✦ ' +
    s.xp +
    " XP</span>";
  if (blocked)
    nav.querySelectorAll("button").forEach((b) => (b.disabled = true));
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
  page = ["Dungeons", "Progress", "Settings"][i];
  [home, stats, settings][i]();
}
function home() {
  view(
    '<aside><div><div class="tag">Campaign / Network+ N10-009</div><h1>Choose a dungeon</h1></div><div class="row"><b>' +
      cleared() +
      ' / 5 conquered</b></div></aside><p>Get 8 out of 10 in each dungeon to unlock The Last Hop.</p><div class="grid">' +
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
            "</small></div></div></button>"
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
        : "<p>10 rooms · 3 hearts · 1 key</p><p>Pick a route. Every miss costs a heart unless you have a shield. Stop at camp after room four. Get at least eight right to earn your key.</p>" +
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
  } else route();
}
function route() {
  let { d, answers } = run,
    n = answers.length;
  if (n === 4 && !run.camp) {
    view(
      '<div class="hero"><div class="tag">Room 04 / Camp</div><h1>Repair station</h1><p>One stop. Pick a supply before heading back in.</p><div class="choices">' +
        btn("♥ Restore one heart", "camp(0)") +
        btn("◈ Block the next hit", "camp(1)") +
        "</div><small>" +
        run.hp +
        " of 3 hearts left. At full health, take the shield.</small></div>",
      d,
    );
    if (run.hp === 3) main.querySelector("button").disabled = true;
    return;
  }
  let ids = candidates(d, n === 9).filter(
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
  if (n === 9) return ask(options[0]);
  view(
    '<div class="hero">' +
      hud() +
      '<div class="panel" style="padding:0"><canvas></canvas><div class="info"><div class="tag">' +
      names[d] +
      '</div><h2>Pick a path</h2><div class="choices">' +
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
      "</div><small>Room 5 starts after camp. The boss waits in room 10.</small></div></div></div>",
    d,
  );
}
function camp(k) {
  run.camp = true;
  if (k) run.shield = 1;
  else run.hp = Math.min(3, run.hp + 1);
  route();
}
function hud() {
  let r = run,
    n = r.answers.length,
    total = r.final ? 25 : 10;
  return (
    "<aside><b>" +
    names[r.d] +
    "</b>" +
    (r.final
      ? '<b id="clock"></b>'
      : '<b><span class="heart">' +
        "♥".repeat(r.hp) +
        "♡".repeat(3 - r.hp) +
        "</span> " +
        (r.shield ? "◈ Shield" : "") +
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
    boss = r.final || r.answers.length === 9;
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
      (boss
        ? '<div class="panel" style="padding:0"><canvas></canvas></div><h3>' +
          enemies[r.d] +
          " <small>“" +
          taunts[r.d] +
          "”</small></h3>"
        : "") +
      '<div class="panel"><div class="tag">' +
      (r.final ? "Final encounter" : q.o + " / " + topics[q.o]) +
      "</div><h2>" +
      safe(q.q) +
      "</h2>" +
      (q.wrong.length
        ? '<div class="choices">' +
          r.opts
            .map((x, j) => btn(safe(x), "submitAnswer(run.opts[" + j + "])"))
            .join("") +
          "</div>"
        : '<form class="row" onsubmit="submitAnswer(this.elements[0].value);return false"><input aria-label="Your answer" required autocomplete="off" placeholder="Your answer"><button class="primary">Submit</button></form>') +
      '<div id="result" aria-live="polite"></div></div>' +
      (r.final ? btn("End attempt", "giveUp()", "link") : "") +
      "</div>",
    r.d,
    boss,
  );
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
}
function submitAnswer(value) {
  let r = run;
  if (r.locked || r.done || !value.trim()) return;
  if (r.final && Date.now() >= r.end) return finish();
  r.locked = true;
  let i = r.i,
    q = bank[i],
    ok = value.trim().toLowerCase() === q.a.toLowerCase();
  r.answers.push({ i, ok, value: value.slice(0, 120) });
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
    "</p><aside>" +
    reviewLink(q) +
    (r.review
      ? btn("Progress", "backToStats()", "primary")
      : btn(
          r.hp && r.answers.length < 10 ? "Continue" : "See results",
          r.hp && r.answers.length < 10 ? "route()" : "finish()",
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
    p = r.score * (r.final ? 4 : 10),
    won = p >= 80;
  if (r.final) {
    s.finals.push(p);
    s.retry = !won;
    delete s.active;
    for (let i of r.list.slice(r.answers.length))
      r.answers.push({ i, ok: false, value: "Unanswered" });
  } else s.best[d] = Math.max(s.best[d], p);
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
      : "Your progress is saved. Get eight right in one run for the key.";
  let missed = r.answers.filter((x) => !x.ok),
    weak = missed.length ? domain(missed[0].i) : 0;
  view(
    '<div class="hero"><div class="panel ' +
      (p === 100 && r.final ? "win" : "") +
      '" style="padding:0"><div class="cut"><canvas></canvas>' +
      (p === 100 && r.final ? "<span>NETWORK RESTORED</span>" : "") +
      '</div><div class="info"><div class="tag">NetQuest score · ' +
      r.score +
      " / " +
      (r.final ? 25 : 10) +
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
              "</b>" +
              safe(q.q) +
              "<span>Review ›</span>",
            "showReview(" + x.i + ")",
            "reviewRow",
          );
        })
        .join("") +
      "</div>",
    d,
    !won && s.seen[d],
  );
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
      " unique questions seen · " +
      due.length +
      " due for review</p>" +
      (due.length
        ? btn("Practice a due question", "review(" + due[0][0] + ")", "primary")
        : "") +
      '<div class="grid">' +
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
            "%</small></div>"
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
      (s.finals.includes(100) ? "✦ Zero packet loss" : "") +
      "</div></div><h2>Missed questions</h2><p>Review dates move out as you get answers right. Delayed recall counts answers after the scheduled date.</p>" +
      list
        .filter(([i, h]) => !h.last)
        .map(
          ([i]) =>
            "<div>" +
            btn(
              safe(bank[i].q) + "<span>Review ›</span>",
              "showReview(" + i + ",true)",
              "reviewRow",
            ) +
            "</div>",
        )
        .join(""),
  );
}
function review(i) {
  run = { d: domain(i), hp: 3, answers: [], score: 0, review: true };
  ask(i);
  main.querySelector(".hero .row").innerHTML =
    "<small>Single question review</small>";
}
function settings() {
  view(
    '<div class="hero"><h1>Settings</h1><div class="panel"><h2>Display</h2>' +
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
  ask(run.list[run.answers.length]);
} else home();
