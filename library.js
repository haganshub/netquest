const chapters = Object.keys(readings),
  weights = [23, 20, 19, 14, 24];
const fieldNames = [
  "OSI layers",
  "Network devices",
  "Cloud models",
  "Ports and protocols",
  "Cables and optics",
  "Network designs",
  "IPv4 and CIDR",
  "Modern networks",
  "Routing",
  "Switching",
  "Wi-Fi",
  "Physical installation",
  "Records and changes",
  "Monitoring and rates",
  "Disaster recovery",
  "DHCP, DNS and time",
  "Remote access",
  "Security principles",
  "Threats and impact",
  "Access controls",
  "Troubleshooting steps",
  "Physical faults",
  "Service faults",
  "Performance and loss",
  "Tool selection",
];
const fieldTitle = (o) => fieldNames[chapters.indexOf(o)];
function titleScreen() {
  page = "Menu";
  const options = [
    [
      "Study",
      3,
      "Read lessons and use cheat sheets",
      "M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 6v15",
    ],
    [
      "Dungeons",
      0,
      cleared() + " of 5 keys collected",
      "M3 21V4h4v4h3V4h4v4h3V4h4v17h-6v-5a3 3 0 0 0-6 0v5z",
    ],
    [
      "Progress",
      1,
      "Run history and weak spots",
      "M4 20V10h4v10zm6 0V4h4v16zm6 0v-7h4v7z",
    ],
    [
      "Settings",
      2,
      "Music, motion and save data",
      "M3 6h5m4 0h9M3 17h10m4 0h4M8 3h4v6H8zM13 14h4v6h-4z",
    ],
  ];
  view(
    `<section class="launch"><div class="horizon"><canvas aria-hidden="true" data-d="0"></canvas><div><span class="tag">Network+ &nbsp; / &nbsp; N10-009</span><h1>Net<span>Quest</span></h1></div></div><div class="playList"><div class="tag">Main menu</div>${options.map(([label, i, hint, path], k) => btn(`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg><span>${label}<small>${hint}</small></span><b>›</b>`, "go(" + i + ")", "mode m" + k)).join("")}</div></section>`,
  );
}
function references(ids) {
  return (
    '<details class="citations"><summary>Sources · open in a new tab</summary>' +
    [...new Set(ids)]
      .map((id) => {
        const [label, url] =
          id === "iana"
            ? ["IANA · Service names and ports", sources[7]]
            : (studyReferences[id] ?? [
                "RFC " + id,
                "https://www.rfc-editor.org/rfc/rfc" + id + ".html",
              ]);
        return `<a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${safe(label)} ↗</a>`;
      })
      .join("") +
    "</details>"
  );
}
function sheet(text) {
  return (
    '<div class="sheet"><table>' +
    text
      .split("\n")
      .map(
        (line, i) =>
          "<tr>" +
          line
            .split("|")
            .map((cell, j) =>
              i && j
                ? "<td>" + safe(cell) + "</td>"
                : '<th scope="' +
                  (i ? "row" : "col") +
                  '">' +
                  safe(cell) +
                  "</th>",
            )
            .join("") +
          "</tr>",
      )
      .join("") +
    "</table></div>"
  );
}
function subnet(prefix = 26, octet = 70) {
  const size = 2 ** (32 - prefix),
    lo = Math.floor(octet / size) * size,
    hi = lo + size - 1;
  return `<div class="tag">192.168.1.${octet}/${prefix}</div><div class="blocks" style="--count:${256 / size}"><i style="left:${lo / 2.56}%;width:${size / 2.56}%"></i></div><small>192.168.1.0 to .255 · highlighted block .${lo} to .${hi}</small>
 <p>32 − ${prefix} = ${32 - prefix} host bits. 2<sup>${32 - prefix}</sup> = ${size} addresses. Count by ${size} from zero until you reach the block containing .${octet}.</p>
 Network <b>192.168.1.${lo}</b><br>Broadcast <b>192.168.1.${hi}</b><br>Usable <b>.${lo + 1} to .${hi - 1}</b> (${size - 2} hosts)`;
}
function compute(form) {
  const out = form.querySelector(".math"),
    [a, b] = form.querySelectorAll("input");
  if (!a.validity.valid || !b.validity.valid) {
    out.textContent = "Enter values within the ranges above.";
    return;
  }
  const x = a.valueAsNumber,
    y = b.valueAsNumber;
  if (a.type === "range") out.innerHTML = subnet(x, y);
  else {
    const fmt = (n) => Number(n.toPrecision(6));
    out.innerHTML = `<strong>${fmt((x * 8) / y)} Mbps</strong><p>1. Convert million bytes to megabits. ${x} × 8 = ${fmt(x * 8)} Mb.</p>2. Divide by seconds. ${fmt(x * 8)} ÷ ${y} ≈ ${fmt((x * 8) / y)} Mbps.`;
  }
}
function cidr() {
  let rows = "CIDR|Mask|Total IPs|Usable*|Increment";
  for (let p = 16; p <= 32; p++) {
    const n = 2 ** (32 - p),
      step = p < 24 ? n / 256 : n;
    rows +=
      "\n/" +
      p +
      "|255.255." +
      (p < 24 ? 256 - step + ".0" : "255." + (256 - step)) +
      "|" +
      n +
      "|" +
      (n > 2 ? n - 2 : n + "*") +
      "|" +
      step +
      (p < 24 ? " in 3rd" : " in 4th");
  }
  return `<form class="bench" oninput="compute(this)" onsubmit="return false"><h3>Find your block</h3><label>Prefix · /24 to /30<input type="range" min="24" max="30" value="26"></label><label>Last octet · 0 to 255<input type="number" min="0" max="255" required value="70"></label><div class="math" aria-live="polite">${subnet()}</div></form>
 <h3>CIDR cheat sheet</h3><p>Subtract the changing mask octet from 256. For /26, 256 − 192 = 64. Blocks start at .0, .64, .128 and .192. For /23, count by two in the third octet. Each block spans two full /24 networks.</p>${sheet(rows)}<p>* A traditional subnet reserves the first and last addresses. A /31 point-to-point link uses both endpoints. A /32 identifies one address.</p>`;
}
function rate() {
  return `<form class="bench" oninput="compute(this)" onsubmit="return false"><h3>Calculate throughput</h3><p>Uppercase B means bytes. Lowercase b means bits. One byte contains eight bits. Decimal Mbps means millions of bits per second.</p><label>Million bytes transferred<input type="number" required min="0" step="any" max="1000000000" value="150"></label><label>Seconds elapsed<input type="number" required min="0.000001" step="any" value="60"></label><div aria-live="polite" class="math"><strong>20 Mbps</strong><p>1. 150 × 8 = 1,200 megabits.</p>2. 1,200 ÷ 60 = 20 Mbps.</div><p>Try 30 million bytes in 60 seconds. Dividing first gives 0.5 MB/s. Multiply by 8 to get 4 Mbps.</p></form>`;
}
function quick(o) {
  const [ids, intro, table] = readings[o];
  return `<p>${intro}</p>${o === "1.7" ? cidr() : ["3.2", "5.4"].includes(o) ? rate() : ""}${sheet(table)}${o === "1.4" ? "<h3>Traffic types</h3><p>Unicast reaches one destination, multicast a subscribed group, broadcast the local broadcast domain and anycast one instance chosen by routing. IPv6 uses multicast in place of broadcast.</p><p>ICMP carries control messages. GRE encapsulates packets. IPsec AH authenticates, ESP can encrypt and authenticate, and IKE negotiates security associations. ICMP, GRE, AH and ESP use IP protocol numbers rather than TCP or UDP ports.</p>" : ""}${references(ids)}`;
}
const knowledge = new Map();
function notesFor(o) {
  if (!knowledge.has(o)) {
    const seen = new Set(),
      notes = [];
    bank.forEach((q, i) => {
      if (q.o !== o) return;
      const n = studyFor(i, q);
      if (seen.has(n.info)) return;
      seen.add(n.info);
      notes.push(n);
    });
    knowledge.set(o, notes);
  }
  return knowledge.get(o);
}
const readKey = "netquest.read.v1";
let readSet = new Set(),
  lastChapter,
  query = "";
try {
  const state = JSON.parse(localStorage.getItem(readKey));
  readSet = new Set(state.read.filter((x) => chapters.includes(x)));
  lastChapter = state.last;
} catch {}
function keepReading() {
  try {
    localStorage.setItem(
      readKey,
      JSON.stringify({ read: [...readSet], last: lastChapter }),
    );
  } catch {}
}
function markRead(button, o) {
  if (readSet.has(o)) readSet.delete(o);
  else readSet.add(o);
  keepReading();
  button.textContent = readSet.has(o) ? "✓ Read · undo" : "Mark as read";
}
function lesson(o) {
  if (run || !chapters.includes(o)) return;
  lastChapter = o;
  keepReading();
  const k = chapters.indexOf(o),
    d = +o[0] - 1;
  view(
    `<article class="reader">${btn("‹ Study", "library()", "link")}<div class="tag">${o} / ${skills[d]}</div><h1>${fieldTitle(o)}</h1>${quick(o)}
 <h2>Field notes</h2>${notesFor(o)
   .map(
     (n) =>
       `<details class="field"><summary>${safe(n.title)}</summary><p>${safe(n.info)}</p><div class="example">${safe(n.example)}</div>${reviewTerms("", "", n)}${references(n.refs)}</details>`,
   )
   .join("")}
 <div class="filters">${btn("‹ Study", "library()", "link")}${btn(readSet.has(o) ? "✓ Read · undo" : "Mark as read", "markRead(this,'" + o + "')")}${k < 24 ? btn("Next · " + fieldTitle(chapters[k + 1]), "lesson('" + chapters[k + 1] + "')", "primary") : ""}</div></article>`,
    d,
  );
}
const lookup = (o) =>
  btn(
    `<small>${o}</small> ${fieldTitle(o)} <b>${readSet.has(o) ? "✓" : "›"}</b>`,
    "lesson('" + o + "')",
    "lookup",
  );
const normalizeSearch = (text) =>
  text.toLowerCase().replaceAll("wi-fi", "wifi").replace(/\s+/g, " ").trim();
function searchBook(value) {
  query = value;
  const needle = normalizeSearch(value);
  const entries = Object.entries(terms).sort(([a], [b]) => a.localeCompare(b));
  const matches = entries.filter((pair) =>
    normalizeSearch(pair.flat().join(" ")).includes(needle),
  );
  const result = skills
    .slice(0, 5)
    .map((name, d) => {
      const list = chapters.filter(
        (o) =>
          +o[0] === d + 1 &&
          (!needle ||
            normalizeSearch(
              [
                o,
                name,
                fieldTitle(o),
                {
                  1.4: "port numbers common ports",
                  1.7: "subnetting subnet mask blocks",
                  3.2: "throughput calculator bandwidth math",
                  2.3: "wireless networks",
                }[o] || "",
                quick(o).replace(/<[^>]+>/g, " "),
                ...notesFor(o).flatMap((n) => [n.info, n.title, n.example]),
              ].join(" "),
            ).includes(needle)),
      );
      return list.length
        ? `<section style="--c:${colors[d]}"><h3>${name} <small>${weights[d]}%</small></h3>${list.map(lookup).join("")}</section>`
        : "";
    })
    .join("");
  document.getElementById("books").innerHTML =
    (result ? '<div class="shelves">' + result + "</div>" : "") +
      (matches.length
        ? `<details id="lexicon" class="field" ${needle ? "open" : ""}><summary>Glossary · ${matches.length} terms</summary>${definitionList(new Map(matches))}</details>`
        : "") || "<p>No matches. Try a shorter word or a port number.</p>";
}
function library() {
  if (run) return;
  page = "Study";
  view(`<div class="tag">Network+ / N10-009</div><h1>Study</h1><p>${readSet.size} of 25 chapters marked as read. Percentages show exam weight. Reading leaves your dungeon scores alone.</p>
 <input id="find" type="search" aria-label="Search the study guide" placeholder="Search topics, ports and abbreviations" value="${safe(query)}" oninput="searchBook(this.value)">
 <div class="filters shortcuts">${chapters.includes(lastChapter) ? btn("Resume · " + fieldTitle(lastChapter), "lesson('" + lastChapter + "')", "primary") : ""}${[
   ["1.7", "CIDR"],
   ["1.4", "Ports"],
   ["1.1", "OSI"],
   ["3.2", "Mbps"],
   ["3.4", "DNS"],
   ["2.3", "Wi-Fi"],
 ]
   .map(([o, name]) => btn(name, "lesson('" + o + "')"))
   .join(
     "",
   )}${btn("Glossary", "searchBook('');document.getElementById('find').value='';const g=document.getElementById('lexicon');g.open=true;g.scrollIntoView()")}</div>
 <div id="books"></div><p>Organized by CompTIA Network+ N10-009 exam objectives, version 6.0. <a href="https://www.comptia.org/en-us/certifications/network/" target="_blank" rel="noopener noreferrer">Exam details ↗</a></p>`);
  searchBook(query);
}
