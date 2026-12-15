// Run with node check.mjs. No packages required.
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
const source = readFileSync(new URL("questions.js", import.meta.url), "utf8");
const { bank, sources } = runInNewContext(source + "\n;({bank,sources})");
assert.equal(new Set(bank.map((x) => x.o)).size, 25);
assert.equal(new Set(bank.map((x) => x.q)).size, bank.length);
const { studyFor, studyReferences } = runInNewContext(
  readFileSync(new URL("study.js", import.meta.url), "utf8") +
    "\n;({studyFor,studyReferences})",
);
for (const [i, x] of bank.entries()) {
  const note = studyFor(i, x);
  assert(note?.title && note.info.length > 60 && note.example.length > 40, x.q);
  assert(note.info !== x.why && note.example !== x.why, x.q);
  assert(
    note.refs.length &&
      note.refs.every((id) => studyReferences[id]?.[1].startsWith("https://")),
    x.q,
  );

  assert(x.a && x.why && sources[x.src], x.q);
  assert.equal(new Set([...x.wrong, x.a]).size, x.wrong.length + 1, x.q);
  assert([0, 3].includes(x.wrong.length));
  for (const choice of x.wrong)
    assert(x.alternatives?.[choice]?.trim(), x.q + " / " + choice);
}
assert.equal(
  new Set(bank.map((q, i) => studyFor(i, q).example)).size,
  bank.length,
);
for (const [index, n] of [6, 5, 5, 3, 6].entries()) {
  const pool = bank.filter((x) => Number(x.o[0]) === index + 1);
  // Allow two misses and a shielded hit before the last correct boss answer.
  assert(pool.filter((x) => x.hard).length >= Math.max(6, n));
  assert(pool.filter((x) => !x.hard).length >= 12);
}
console.log(bank.length, "prompts checked across 25 groups");
const { termsIn, reviewTerms, terms } = runInNewContext(
  readFileSync(new URL("terms.js", import.meta.url), "utf8") +
    "\n;({termsIn,reviewTerms,terms})",
);
for (const [short, [full, meaning]] of Object.entries(terms)) {
  assert(termsIn(short).has(short) && full && meaning, short);
}
assert.equal(
  termsIn("certificate SAN").get("SAN")[0],
  "Subject Alternative Name",
);
assert.equal(termsIn("SAN").get("SAN")[0], "Storage Area Network");
assert.equal(termsIn("20 A").get("A")[0], "Ampere");
assert(!termsIn("A switch").has("A"));
for (const term of ["PoE+", "VLAN", "DNSSEC", "SNMPv3", "802.1Q", "PCI DSS"]) {
  assert(termsIn("PoE+ VLANs DNSSEC SNMPv3 802.1Q PCI DSS").has(term), term);
}
bank.forEach((q, i) =>
  assert(
    !reviewTerms(q.q, q.a, studyFor(i, q), q.why).includes("undefined"),
    q.q,
  ),
);
console.log(Object.keys(terms).length, "review terms checked");
for (const [i, q] of bank.entries()) {
  assert(reviewTerms(q.q, q.a, studyFor(i, q), q.why).includes("<dt>"), q.q);
}

const { readings } = runInNewContext(
  readFileSync(new URL("lessons.js", import.meta.url), "utf8") +
    ";({readings})",
);
assert.deepEqual(
  Object.keys(readings).sort(),
  [...new Set(bank.map((q) => q.o))].sort(),
);
for (const [o, [refs, principle, table]] of Object.entries(readings)) {
  assert(principle.length > 80 && refs.length > 0, o);
  const rows = table.split("\n");
  assert(
    rows.length >= 5 &&
      rows.every((r) => r.split("|").length === rows[0].split("|").length),
    o,
  );
}
console.log("25 chapter tables matched to question objectives");
