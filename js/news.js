// One-time "what's new" message, shown after the greeting.
import { PROFILE, key } from "./profile.js";
import { modal } from "./ui.js";

const SEEN = key("news.practical");

export async function showNews() {
  if (!["hazim", "lara", "retaj"].includes(PROFILE.id) || localStorage.getItem(SEEN)) return;
  const v = await modal({
    title: "New: Practical 🦴",
    body: `<div class="stack" style="line-height:1.65">
      <p>There's something new in BigNotes called <b>Practical</b>.</p>
      <p>Upload your practical PDF and it takes the pictures inside (a skull, muscles, anything), covers the labels, and quizzes you on them like the real practical exam. Pick from choices or write the answer yourself.</p>
      <div><b>How to try it:</b>
        <ol style="margin:6px 0 0;padding-inline-start:24px;list-style:decimal">
          <li>Open the PDF from <b>Library</b></li>
          <li>Tap <b>Generate</b> and choose only <b>Practical</b></li>
          <li>Select the pages that have pictures, then tap <b>Generate</b></li>
          <li>When it's done, tap <b>Start practical</b></li>
        </ol></div>
      <p>It's still new and can make mistakes, so check the answers against your lecture. If a circle is in the wrong place or a label isn't covered, send me a screenshot.</p>
      <p>Try it and tell me what you think: does it work well, and what's missing? 🙏</p></div>`,
    actions: [
      { label: "Later", kind: "ghost", value: () => null },
      { label: "Try it now", kind: "primary", value: () => "try" },
    ],
  });
  localStorage.setItem(SEEN, "1");
  if (v === "try") location.hash = "#/library";
}
