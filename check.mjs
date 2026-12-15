// Run with node check.mjs. No packages required.
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
const source = readFileSync(new URL("questions.js", import.meta.url), "utf8");
const { bank, sources } = runInNewContext(source + "\n;({bank,sources})");
assert.equal(new Set(bank.map((x) => x.o)).size, 25);
assert.equal(new Set(bank.map((x) => x.q)).size, bank.length);
for (const x of bank) {
  assert(x.lesson?.startsWith("https://www.professormesser.com/"), x.q);
  assert(x.a && x.why && sources[x.src], x.q);
  assert.equal(new Set([...x.wrong, x.a]).size, x.wrong.length + 1, x.q);
  assert([0, 3].includes(x.wrong.length));
  for (const choice of x.wrong)
    assert(x.alternatives?.[choice]?.trim(), x.q + " / " + choice);
}
for (const [index, n] of [6, 5, 5, 3, 6].entries()) {
  const pool = bank.filter((x) => Number(x.o[0]) === index + 1);
  assert(pool.filter((x) => x.hard).length >= n);
  assert(pool.filter((x) => !x.hard).length >= 9);
}
console.log(bank.length, "prompts checked across 25 groups");
