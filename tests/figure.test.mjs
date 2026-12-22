// Run: node tests/figure.test.mjs
import assert from "node:assert/strict";
import { toBox, gradeTyped } from "../js/figure.js";

assert.deepEqual(toBox([100, 200, 300, 400]), [0.2, 0.1, 0.4, 0.3]); // y-first → x-first
assert.deepEqual(toBox([-5, 0, 1200, 500]), [0, 0, 0.5, 1]);
for (const bad of [null, [1, 2, 3], [300, 200, 100, 400], [0, 0, "x", 5]]) assert.equal(toBox(bad), null);

const q = { options: [{ text: "Foramen magnum" }, { text: "Ilium" }], answerIndex: 1, accept: ["Iliac bone"] };
assert.ok(gradeTyped(q, " the ILIUM. "));
assert.ok(gradeTyped(q, "iliac-bone"));
assert.ok(!gradeTyped(q, "ileum"));
assert.ok(!gradeTyped(q, "  "));
assert.ok(!gradeTyped({ ...q, accept: [""] }, "the"));
console.log("ok");
