// Run: node tests/essay.test.mjs
import assert from "node:assert/strict";
import { cleanEssay, toHits, essayScore } from "../js/essay.js";

const raw = { stem: "Discuss", model: "Because", points: ["a", " ", "b", "c"], page: 9, topic: "T", difficulty: "easy" };
const q = cleanEssay(raw, [3, 4]);
assert.deepEqual(q.essay.points, ["a", "b", "c"]);
assert.equal(q.page, 3); // unknown page falls back to the batch's first
assert.equal(q.options[q.answerIndex].text, "Because");
assert.equal(cleanEssay({ ...raw, points: ["a"] }, [3]), null);
assert.equal(cleanEssay({ ...raw, model: "" }, [3]), null);

assert.deepEqual(toHits(["a", "b", "c"], [true, "yes"]), [true, false, false]);
assert.deepEqual(toHits(["a"], undefined), [false]);
assert.equal(essayScore([true, true, true, false, false]).pass, true); // exactly 60%
assert.equal(essayScore([true, false]).pass, false);
console.log("ok");
