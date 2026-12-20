import { benchmark, rank } from "./public/retrieval.mjs";
import test from "node:test";
import assert from "node:assert/strict";
test("rare matching words break a shared topic tie", () => {
  assert.equal(rank("refund status")[0].id, "R5");
});
test("missing evidence has zero reciprocal rank and fails recall", async () => {
  const out = await benchmark(undefined, [["missing", "missing", "unknown"]]);
  assert.equal(out.recall3, 0);
  assert.equal(out.traces[0].rank, 0);
});
test("retrieval success does not imply answer success", async () => {
  const out = await benchmark(async () => "incorrect [R1]");
  assert.equal(out.stats["B passed"], "0/6");
  assert.equal(out.recall3, 1);
});
