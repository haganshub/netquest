// Shared mixer for the game, study plan and diagnostic.
(() => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  let ctx,
    music,
    fx,
    noise,
    next,
    step = 0,
    lastHover = -1;
  const tracks = ["Lo-fi", "Techno", "Classical"];
  const clips = {},
    key = "netquest.audio.v1",
    prefs = { track: tracks[0], music: 30, fx: 45, muted: false };
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    for (const k of ["music", "fx"])
      if (saved?.[k] >= 0 && saved[k] <= 100) prefs[k] = Number(saved[k]);
    if (tracks.includes(saved?.track)) prefs.track = saved.track;
    prefs.muted = saved?.muted === true;
  } catch {}
  const opener = document.createElement("button");
  opener.id = "soundButton";
  opener.setAttribute("popovertarget", "mixer");
  opener.setAttribute("aria-label", "Sound settings");
  opener.title = "Sound settings";
  document.body.insertAdjacentHTML(
    "beforeend",
    `<style>
#soundButton{background:transparent;border:0;color:inherit;padding:6px;cursor:pointer;line-height:1;min-width:32px;float:right}
#soundButton svg{pointer-events:none;display:block;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#soundButton:hover{color:#58fddd}
#mixer{box-sizing:border-box;inset:12px 12px auto auto;margin:0;padding:18px;border:1px solid #385566;border-radius:12px;color:#eef6ff;background:#101c2a;box-shadow:0 12px 40px #0008;width:min(300px,94vw);font:15px system-ui;z-index:1000}
#mixer label{display:grid;grid-template-columns:1fr auto;gap:6px;margin-top:14px;color:inherit}
#mixer input{grid-column:1/-1;box-sizing:border-box;width:100%;height:24px;padding:0;accent-color:#58fddd;cursor:pointer;margin:0}
#mixer button{font:inherit;color:#58fddd;background:none;border:0;padding:4px;cursor:pointer}
#mixer div{display:flex;align-items:center;justify-content:space-between}
@media print{#mixer,#soundButton{display:none}}
.soundtrack{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.soundtrack button,#mixer .soundtrack button{font:600 14px system-ui;background:#192837;color:#c4d4e4;padding:10px 8px;flex:1;white-space:nowrap;border:1px solid #35495b;border-radius:7px}
.soundtrack button[aria-pressed=true],#mixer .soundtrack button[aria-pressed=true]{background:#72f6ca;color:#091621;border-color:#72f6ca}
.soundtrack button:hover,#mixer .soundtrack button:hover{border-color:#72f6ca}
</style><section popover id="mixer" aria-label="Sound settings"><div><b>Sound</b><button id="muteAll"></button><button popovertarget="mixer" popovertargetaction="hide">Close</button></div>
<label>Music<output></output><input type="range" aria-label="Music" id="musicVolume"></label>
<label>Effects<output></output><input type="range" aria-label="Effects" id="fxVolume"></label></section>`,
  );
  const panel = document.querySelector("#mixer"),
    mute = panel.querySelector("#muteAll");
  window.trackPicker = () =>
    '<div class="soundtrack" role="group" aria-label="Music track">' +
    tracks
      .map(
        (track) =>
          `<button type="button" data-track="${track}" aria-pressed="${track === prefs.track}">${track}</button>`,
      )
      .join("") +
    "</div>";
  panel
    .querySelector("label")
    .insertAdjacentHTML("beforebegin", window.trackPicker());
  document.addEventListener("click", (e) => {
    const track = e.target.closest?.("[data-track]")?.dataset.track;
    if (!tracks.includes(track) || track === prefs.track) return;
    prefs.track = track;
    document
      .querySelectorAll("[data-track]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.track === track)),
      );
    update();
    if (ctx) changeScore();
  });
  if (!panel.showPopover) {
    panel.hidden = true;
    panel.style.position = "fixed";
    opener.onclick = panel.querySelector("[popovertarget]").onclick = () =>
      (panel.hidden = !panel.hidden);
  }
  window.mountSound = () => document.querySelector("nav")?.append(opener);
  if (document.querySelector("nav")) window.mountSound();
  else document.body.prepend(opener);
  function mix() {
    const silent = prefs.muted || !(prefs.music || prefs.fx);
    opener.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3z"/><path d="' +
      (silent ? "M17 9l5 6m0-6-5 6" : "M16 8q4 4 0 8m3-11q7 7 0 14") +
      '"/></svg>';
    mute.textContent = prefs.muted ? "Unmute" : "Mute all";
    for (const k of ["music", "fx"]) {
      const input = panel.querySelector("#" + k + "Volume");
      input.value = prefs[k];
      input.previousElementSibling.value = input.value + "%";
    }
    if (ctx) {
      for (const [bus, value] of [
        [music, prefs.music],
        [fx, prefs.fx],
      ])
        bus.gain.setTargetAtTime(
          prefs.muted ? 0 : value / 100,
          ctx.currentTime,
          0.03,
        );
    }
  }
  function update() {
    mix();
    try {
      localStorage.setItem(key, JSON.stringify(prefs));
    } catch {}
  }
  mute.onclick = () => {
    prefs.muted = !prefs.muted;
    update();
    if (!prefs.muted) cue("switch");
  };
  for (const k of ["music", "fx"])
    panel.querySelector("#" + k + "Volume").oninput = (e) => {
      prefs[k] = +e.target.value;
      prefs.muted = false;
      update();
    };
  mix();
  function unlock() {
    if (!ctx) {
      try {
        ctx = new Audio();
      } catch {
        return;
      }
      music = ctx.createGain();
      fx = ctx.createGain();
      for (const bus of [music, fx]) {
        bus.gain.value = 0;
        bus.connect(ctx.destination);
      }
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++)
        samples[i] = Math.random() * 2 - 1;
      for (const [name, data] of Object.entries(window.netQuestClips || {})) {
        const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
        ctx.decodeAudioData(
          bytes.buffer,
          (b) => (clips[name] = b),
          () => {},
        );
      }
      mix();
      changeScore();
      setInterval(schedule, 80);
    }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  }
  for (const event of ["pointerdown", "keydown", "click"])
    document.addEventListener(
      event,
      (e) => {
        if (e.isTrusted) unlock();
      },
      true,
    );
  document.addEventListener("visibilitychange", () => {
    if (ctx) (document.hidden ? ctx.suspend() : ctx.resume()).catch(() => {});
  });
  function envelope(source, bus, t, d, v, attack = 0.006, filter) {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(v, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.00001, t + d);
    if (filter) {
      source.connect(filter);
      filter.connect(gain);
    } else source.connect(gain);
    gain.connect(bus);
    source.start(t);
    source.stop(t + d + 0.01);
  }
  function tone(bus, t, hz, d, v, type = "sine", end = hz, attack) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(end, t + d * 0.55);
    envelope(osc, bus, t, d, v, attack);
  }
  function air(bus, t, hz, d, v, end = hz) {
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter();
    src.buffer = noise;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(hz, t);
    filter.frequency.exponentialRampToValueAtTime(end, t + d * 0.65);
    envelope(src, bus, t, d, v, d * 0.21, filter);
  }
  const hz = (n) => 440 * 2 ** ((n - 69) / 12);
  // 80 BPM, swung sixteenths. Each voicing starts with a bass note.
  const chords = [
    [38, 53, 57, 60, 64],
    [34, 53, 57, 60, 62],
    [41, 52, 55, 57, 60],
    [36, 52, 55, 58, 62],
    [38, 53, 57, 60, 64],
    [31, 53, 57, 58, 62],
    [34, 53, 57, 60, 62],
    [33, 52, 55, 60, 64],
  ];
  // Route each arrangement through its own gain so notes already scheduled
  // on the previous track fade out even during rapid track changes.
  let score;
  function changeScore() {
    const t = ctx.currentTime;
    if (score) {
      const old = score;
      old.gain.cancelScheduledValues(t);
      old.gain.setTargetAtTime(0, t, 0.042);
      setTimeout(() => old.disconnect(), 450);
    }
    score = ctx.createGain();
    score.connect(music);
    score.gain.value = 0;
    score.gain.setTargetAtTime(1, t, 0.055);
    next = t + 0.06;
    step = 0;
    schedule();
  }
  // 124 BPM. Four-on-the-floor kick, offbeat bass, gated minor ninth chords.
  const synthChords = [
    [33, 57, 60, 64, 71],
    [29, 57, 60, 64, 69],
    [36, 55, 60, 64, 67],
    [31, 55, 59, 62, 69],
    [33, 57, 60, 64, 71],
    [36, 55, 60, 64, 67],
    [38, 53, 57, 60, 65],
    [31, 55, 59, 62, 69],
  ];
  function techno(bus, bar, i, t) {
    const [root, ...keys] = synthChords[Math.floor(bar / 2) % 8];
    const breakBar = bar >= 16 && bar < 20;
    if (!breakBar && i % 4 === 0 && !(bar === 31 && i >= 12)) {
      tone(bus, t, 158, 0.54, 0.32, "sine", 43, 0.002);
      air(bus, t, 2400, 0.038, 0.057);
    }
    if (i % 4 === 2) {
      air(bus, t, 7200, breakBar ? 0.09 : 0.21, 0.05);
      if (!breakBar) {
        tone(bus, t, hz(root), 0.54, 0.159, "triangle");
        tone(bus, t, hz(root + 12), 0.28, 0.045);
      }
    }
    if (i % 8 === 4 && !breakBar) {
      air(bus, t, 1400, 0.24, 0.113, 2800);
      air(bus, t + 0.018, 2600, 0.12, 0.061);
    }
    if (i === 0 || (i === 11 && bar % 2))
      keys.forEach((n, k) => {
        tone(bus, t + 0.02, hz(n), breakBar ? 3 : 1.1, 0.033, "triangle");
        tone(bus, t + 0.022, hz(n) * 1.005, 1.4, 0.021);
      });
    if (bar >= 4 && bar < 31 && [1, 4, 7, 10, 13, 15].includes(i)) {
      const n =
        keys[(Math.floor(i / 3) + (bar % 2)) % 4] +
        (bar >= 20 && i === 13 ? 12 : 0);
      const osc = ctx.createOscillator(),
        filter = ctx.createBiquadFilter();
      osc.type = "sawtooth";
      osc.frequency.value = hz(n);
      filter.frequency.setValueAtTime(1100 + 700 * Math.sin(step * 0.022), t);
      filter.frequency.exponentialRampToValueAtTime(330, t + 0.14);
      envelope(osc, bus, t, 0.39, 0.075, 0.008, filter);
      tone(bus, t + 0.363, hz(n), 0.35, 0.026);
    }
  }
  // Original 3/4 piano miniature. Each row carries a left hand triad
  // and six eighth-note melody positions. Zero lets a note ring.
  const waltz = [
    [45, 52, 60, 76, 0, 72, 71, 72, 0],
    [41, 48, 57, 69, 0, 0, 72, 76, 0],
    [48, 55, 64, 79, 0, 76, 0, 72, 0],
    [43, 50, 59, 71, 0, 0, 0, 67, 71],
    [45, 52, 60, 72, 0, 76, 0, 81, 0],
    [38, 45, 53, 77, 0, 74, 72, 71, 69],
    [40, 47, 56, 71, 0, 76, 0, 68, 0],
    [45, 52, 60, 69, 0, 0, 0, 0, 0],
    [48, 55, 64, 79, 0, 81, 79, 76, 0],
    [43, 50, 59, 74, 0, 71, 0, 74, 0],
    [45, 52, 60, 76, 0, 0, 79, 81, 0],
    [41, 48, 57, 84, 0, 81, 0, 77, 0],
    [38, 45, 53, 74, 0, 77, 0, 81, 0],
    [40, 47, 56, 80, 0, 76, 74, 71, 68],
    [45, 52, 60, 69, 0, 72, 0, 76, 0],
    [40, 47, 56, 71, 0, 0, 0, 68, 71],
  ];
  function piano(bus, t, n, v) {
    // The upper partials die away first. Slightly stretch the overtones
    // and detune a second string to give sustained notes a slow shimmer.
    const f = hz(n),
      d = n < 55 ? 3.3 : 2.45;
    for (const [ratio, level, decay] of [
      [1, 0.72, 1],
      [1.0016, 0.29, 0.87],
      [2.0007, 0.34, 0.68],
      [3.002, 0.14, 0.5],
      [4.006, 0.085, 0.28],
      [5.012, 0.045, 0.18],
    ]) {
      const osc = ctx.createOscillator(),
        g = ctx.createGain();
      osc.frequency.value = f * ratio;
      const peak = level * v,
        end = t + d * decay;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.005);
      g.gain.exponentialRampToValueAtTime(peak * 0.26, t + 0.25 * decay);
      g.gain.exponentialRampToValueAtTime(0.00001, end);
      osc.connect(g).connect(bus);
      osc.start(t);
      osc.stop(end + 0.01);
    }
    air(bus, t, 1050, 0.055, v * 0.08);
  }
  function classical(bus, bar, i, t) {
    const row = waltz[bar % 16],
      late = [0, 0.012, 0.006, 0.018, 0.008, 0.019][i];
    const velocity = 0.9 + 0.12 * Math.sin(bar * 0.9);
    const chordIndex = (bar >= 16 ? [0, 1, 2, 1, 2, 1] : [0, 1, 2, -1, 1, -1])[
      i
    ];
    if (chordIndex >= 0)
      piano(
        bus,
        t + late,
        row[chordIndex],
        velocity * (i === 0 ? 0.106 : 0.056),
      );
    if (row[i + 3])
      piano(
        bus,
        t + late + 0.011,
        row[i + 3],
        velocity * (i % 2 ? 0.092 : 0.127),
      );
  }
  function schedule() {
    const music = score;
    if (ctx.state !== "running" || document.hidden) return;
    if (next < ctx.currentTime) next = ctx.currentTime + 0.03;
    while (next < ctx.currentTime + 0.35) {
      if (prefs.track !== "Lo-fi") {
        const fast = prefs.track === "Techno",
          beats = fast ? 16 : 6;
        const time = next,
          bar = Math.floor(step / beats),
          i = step % beats;
        next += fast ? 15 / 124 : 30 / 78;
        step = (step + 1) % (beats * 32);
        if (!prefs.muted && prefs.music)
          (fast ? techno : classical)(music, bar, i, time);
        continue;
      }
      const bar = Math.floor(step / 16),
        i = step % 16,
        t = next + (i % 2 ? 0.026 : 0),
        chord = chords[bar % 8];
      next += 0.1875;
      step = (step + 1) % 512;
      if (prefs.muted || !prefs.music) continue;
      const play = (note, d, v, delay = 0, type = "sine") =>
        tone(music, t + delay, hz(note), d, v, type, hz(note) * 0.997, 0.025);
      if (i === 0 || (i === 10 && bar % 2 === 0))
        chord.slice(1).forEach((n, j) => {
          play(n, i ? 1.6 : 4, i ? 0.039 : 0.068, j * 0.019);
          play(n + 12, 0.72, 0.012, j * 0.019);
        });
      if (i === 0 || i === 7 || (i === 12 && bar % 2))
        play(chord[0] + (i === 7 ? 7 : 0), i ? 1.1 : 2.2, 0.17);
      if (i === 0 || i === 8 || (i === 11 && bar % 4 === 2))
        tone(music, t, 123, 0.48, 0.26, "sine", 44);
      if (i === 4 || i === 12) {
        air(music, t + 0.012, 1550, 0.23, 0.078);
        tone(music, t + 0.01, 185, 0.15, 0.055, "triangle", 144);
      }
      if (i % 4 === 2 || (i === 15 && bar % 2))
        air(
          music,
          t,
          5800,
          0.09 + 0.04 * Math.random(),
          0.027 + Math.random() * 0.022,
        );
      const motif = [[3, 6, 13], [2, 9], [6, 10, 14], []][
        (bar + Math.floor(bar / 8)) % 4
      ];
      if (bar >= 4 && bar < 30 && motif.includes(i)) {
        const note = chord[1 + ((bar + i + Math.floor(bar / 8)) % 4)] + 12;
        play(note, 1, 0.051, 0, "triangle");
        play(note, 1, 0.017, 0.5625);
      }
    }
  }
  function cue(name) {
    if (!ctx || prefs.muted || !prefs.fx || document.hidden) return;
    const t = ctx.currentTime;
    if (name === "encounter") {
      air(fx, t, 2600, 0.38, 0.11, 340);
      tone(fx, t + 0.06, 98, 0.75, 0.16, "triangle", 73);
      return;
    }
    if (name === "hover") return uiSound("menu", true);
    if (sample(name, 1, 0.23)) return;
    if (name === "wrong" || name === "loss") {
      for (const f of [146, 154])
        tone(
          fx,
          t + 0.045,
          f,
          name === "loss" ? 0.78 : 0.32,
          0.115,
          "triangle",
          name === "loss" ? 65 : 110,
        );
      return;
    }
    const notes = {
      correct: [69, 72, 76],
      win: [62, 69, 72, 76, 81],
      reward: [69, 72, 76, 81],
    }[name];
    if (notes)
      notes.forEach((n, i) =>
        tone(
          fx,
          t + 0.045 + i * (name === "win" ? 0.135 : 0.065),
          hz(n),
          0.55,
          0.118,
        ),
      );
    else tone(fx, t, 550, 0.064, 0.12, "triangle", 300);
  }
  window.gameSound = cue;
  const target = (e) =>
    e.target.closest?.(
      "button:enabled,a[href],summary,input:enabled,select:enabled,textarea:enabled,[role=button]",
    );
  function sample(name, rate, volume) {
    if (!clips[name]) return false;
    const source = ctx.createBufferSource(),
      level = ctx.createGain();
    source.buffer = clips[name];
    source.playbackRate.value = rate;
    level.gain.value = volume;
    source.connect(level).connect(fx);
    source.start();
    return true;
  }
  // Each pair holds a hover and a press. Sample, speed, level, then optional
  // filtered sweep (start Hz, end Hz, seconds) and soft tonal accent (Hz).
  const voices = {
    menu: [
      ["focus", 1, 0.072, 980, 2900, 0.105],
      ["click", 1, 0.22],
    ],
    dungeon: [
      ["paper", 0.67, 0.077, 420, 1620, 0.24],
      ["switch", 0.72, 0.19, 1350, 330, 0.25, 110],
    ],
    footer: [
      ["light", 1.35, 0.045],
      ["plink", 1.25, 0.13],
    ],
    path: [
      ["paper", 1.15, 0.065, 2000, 680, 0.155],
      ["route", 0.88, 0.15],
    ],
    answer: [
      ["key", 1.25, 0.08],
      ["key", 0.86, 0.22, 0, 0, 0, 294],
    ],
    review: [
      ["light", 0.8, 0.055, 1450, 3600, 0.12],
      ["paper", 0.92, 0.14],
    ],
    advance: [
      ["focus", 0.74, 0.08, 780, 1900, 0.13],
      ["route", 1.16, 0.14, 0, 0, 0, 440],
    ],
    settings: [
      ["key", 0.95, 0.075],
      ["switch", 1.15, 0.16],
    ],
  };
  const variants = new Map();
  function uiSound(group, hover = false) {
    if (!ctx || prefs.muted || !prefs.fx || document.hidden) return;
    const voice = voices[group][hover ? 0 : 1];
    const [name, speed, level, low, high, length, note] = voice;
    // Move to a nearby pitch without repeating the last take.
    const index =
      ((variants.get(voice) ?? 1) + 1 + Math.floor(Math.random() * 2)) % 3;
    variants.set(voice, index);
    const bend = [0.957, 1, 1.044][index],
      t = ctx.currentTime;
    if (!sample(name, speed * bend, level))
      tone(fx, t, hover ? 700 : 400, 0.07, level * 0.55);
    if (low) air(fx, t, low * bend, length, hover ? 0.055 : 0.09, high * bend);
    if (note)
      tone(
        fx,
        t,
        note,
        group === "dungeon" ? 0.37 : 0.105,
        0.092,
        "sine",
        note * 0.82,
      );
  }
  function family(el) {
    if (el.closest("footer")) return "footer";
    if (el.closest(".card")) return "dungeon";
    if (
      el.closest(
        "dialog,summary,.reviewRow,[aria-haspopup=dialog],#result .link",
      )
    )
      return "review";
    if (el.closest("#mixer,select")) return "settings";
    if (el.matches("input")) return "menu";
    return (
      el.closest("[data-sound]")?.dataset.sound ||
      (el.matches(".primary") ? "advance" : "menu")
    );
  }
  function hover(e) {
    const el = target(e);
    if (
      !ctx ||
      !el ||
      el.matches("input:not([type]),input[type=text],textarea") ||
      el.contains(e.relatedTarget) ||
      ctx.currentTime - lastHover < 0.095
    )
      return;
    lastHover = ctx.currentTime;
    uiSound(family(el), true);
  }
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType === "mouse") hover(e);
  });
  document.addEventListener("focusin", (e) => {
    if (e.target.matches(":focus-visible")) hover(e);
  });
  document.addEventListener(
    "click",
    (e) => {
      const el = target(e);
      if (
        !el ||
        el === mute ||
        el.type === "range" ||
        (el.closest("dialog") && el.closest("form[method=dialog]"))
      )
        return;
      uiSound(family(el));
    },
    true,
  );
  document.addEventListener(
    "change",
    (e) => {
      if (target(e)?.matches("select,input[type=range]")) uiSound("settings");
    },
    true,
  );
  document.addEventListener("close", () => cue("close"), true);
})();
