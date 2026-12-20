import test from "node:test";
import assert from "node:assert/strict";
import { sample, run, transition } from "./public/engine.mjs";
test("reject incomplete and empty batches", () => {
  assert.throws(() => run([]));
  assert.throws(() => run([[""]]));
});
test("EvalOps sample and edge cases", () => {
  const result = run(sample);
  assert.equal(result.stats.Regressions, 1);
  assert.equal(
    run([["q", "30", "r", "130 [r]", "30 [r]"]]).rows[0][3],
    "Fixed",
  );
});
