// Run: node tests/business.test.mjs
// The business version must never send medical instructions to the AI, and medicine must stay as it was.
import assert from "node:assert/strict";

const store = {};
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] };
globalThis.location = { search: "?for=business", pathname: "/" };
const sent = [];
globalThis.fetch = async (_url, { body }) => {
  sent.push(body);
  return { ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: "{}" }] } }] }) };
};

const { PROFILE } = await import("../js/profile.js");
assert.equal(PROFILE.ns, "bignotes-business");
const { settings } = await import("../js/db.js");
settings.set({ apiKey: "test" });
const ai = await import("../js/ai.js");

const q = { stem: "Break-even units?", options: [{ text: "10" }, { text: "20" }], answerIndex: 0 };
await ai.generateChunk({ pages: [1], parts: [{ text: "x" }] }, { mcqs: 1, flashcards: 1, cases: 1, notes: 1 }, { docName: "Costs" });
for (const lang of ["en", "ar"]) {
  await ai.explainMore(q, { lang });
  await ai.askLecture({ docName: "Costs", context: [], history: [], question: "?", lang });
}
assert.equal(sent.length, 8);
for (const body of sent) {
  assert.match(body, /business/i);
  assert.doesNotMatch(body, /medic|clinic|patient|USMLE|drug|physio|dental|Thanaweya/i);
}

globalThis.location = { search: "", pathname: "/hazim-bignotes/" };
assert.equal((await import("../js/profile.js?hazim")).PROFILE.id, "hazim");
globalThis.location = { search: "", pathname: "/business/" };
assert.equal((await import("../js/profile.js?path")).PROFILE.id, "business");
console.log("ok");
