import assert from "node:assert";
import {it} from "vitest";
import {line, curveStepAbove, curveStepBelow, curveStepLeft, curveStepRight} from "d3-shape";
import {assertPathEqual} from "../asserts.js";

it("curveStepAbove and curveStepBelow trace opposite sides of a step-after line", () => {
  const data = [[0, 2], [4, 5], [8, 1]];
  assertPathEqual(line().curve(curveStepAbove)(data), "M0.5,1.5L4.5,1.5L4.5,4.5L7.5,4.5L7.5,0.5");
  assertPathEqual(line().curve(curveStepBelow)(data), "M-0.5,2.5L3.5,2.5L3.5,5.5L8.5,5.5L8.5,1.5");
});

it("curveStepLeft and curveStepRight transpose the step outlines", () => {
  const data = [[2, 0], [5, 4], [1, 8]];
  assertPathEqual(line().curve(curveStepLeft)(data), "M1.5,0.5L1.5,4.5L4.5,4.5L4.5,7.5L0.5,7.5");
  assertPathEqual(line().curve(curveStepRight)(data), "M2.5,-0.5L2.5,3.5L5.5,3.5L5.5,8.5L1.5,8.5");
});

it("curveStepAbove restarts after a gap and compares unshifted heights", () => {
  const l = line().curve(curveStepAbove).defined(d => d != null);
  assert.strictEqual(l([]), null);
  assertPathEqual(l([[0, 2], [4, 1.75], null, [8, 1]]), "M0.5,1.5L3.5,1.5L3.5,1.25M8.5,0.5Z");
});
