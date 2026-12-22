// One-time "what's new" message, shown after the greeting.
// New announcement: change the text and the key below, and everyone sees it once more.
import { PROFILE, key } from "./profile.js";
import { modal } from "./ui.js";

const SEEN = key("news.practical-essay");

export async function showNews() {
  if (!["hazim", "lara", "retaj"].includes(PROFILE.id) || localStorage.getItem(SEEN)) return;
  const v = await modal({
    title: "New: Practical and Essay 🦴✍️",
    body: `<div class="stack" style="line-height:1.65">
      <p>Two new kinds of questions in BigNotes:</p>
      <p><b>Practical:</b> upload your practical PDF and it takes the pictures inside (a skull, muscles, anything), covers the labels, and quizzes you on them like the real practical exam. Pick from choices or write the answer yourself.</p>
      <p><b>Essay:</b> written questions from your lecture. Answer in English or Arabic, and it marks your answer point by point, tells you what you missed, and shows a model answer.</p>
      <div><b>How to try them:</b>
        <ol style="margin:6px 0 0;padding-inline-start:24px;list-style:decimal">
          <li>Open the PDF from <b>Library</b></li>
          <li>Tap <b>Generate</b> and choose <b>Practical</b> or <b>Essay</b></li>
          <li>Select the pages (for Practical, the ones with pictures), then tap <b>Generate</b></li>
          <li>When it's done, tap <b>Start practical</b> or <b>Start essay</b></li>
        </ol></div>
      <p>They're still new and can make mistakes, so check the answers against your lecture. If a circle is in the wrong place, a label isn't covered, or an essay is marked unfairly, send me a screenshot.</p>
      <p>Try them and tell me what you think: do they work well, and what's missing? 🙏</p></div>`,
    actions: [
      { label: "Later", kind: "ghost", value: () => null },
      { label: "Try it now", kind: "primary", value: () => "try" },
    ],
  });
  localStorage.setItem(SEEN, "1");
  if (v === "try") location.hash = "#/library";
}
