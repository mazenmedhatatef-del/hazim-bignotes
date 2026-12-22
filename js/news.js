// One-time "what's new" message, shown after the greeting.
import { PROFILE, key } from "./profile.js";
import { modal } from "./ui.js";

const SEEN = key("news.practical");

export async function showNews() {
  if (!["hazim", "lara", "retaj"].includes(PROFILE.id) || localStorage.getItem(SEEN)) return;
  const v = await modal({
    title: "جديد: Practical 🦴",
    body: `<div class="stack" style="line-height:1.8">
      <p>نزلت حاجة جديدة في BigNotes اسمها <b>Practical</b>.</p>
      <p>بترفع الـ PDF بتاع العملي، وهو بياخد الصور اللي فيه (جمجمة، عضلات، أي حاجة) ويغطي الأسماء ويسألك عليها زي امتحان العملي. تقدر تختار من اختيارات أو تكتب الإجابة بنفسك.</p>
      <div><b>تجربوها إزاي:</b>
        <ol style="margin:6px 0 0;padding-inline-start:24px;list-style:decimal">
          <li>افتحوا الـ PDF من <bdi>Library</bdi></li>
          <li>دوسوا <bdi>Generate</bdi> واختاروا <bdi>Practical</bdi> بس</li>
          <li>حددوا الصفحات اللي فيها صور ودوسوا <bdi>Generate</bdi></li>
          <li>لما يخلص دوسوا <bdi>Start practical</bdi></li>
        </ol></div>
      <p>لسه جديدة وممكن تغلط، فراجعوا الإجابات من المحاضرة. لو لقيتوا الدايرة في مكان غلط أو اسم باين من غير تغطية، ابعتولي سكرين شوت.</p>
      <p>جربوها وقولولي رأيكم: شغالة كويس ولا لأ، وإيه اللي ناقصها؟ 🙏</p></div>`,
    actions: [
      { label: "بعدين", kind: "ghost", value: () => null },
      { label: "أجربها دلوقتي", kind: "primary", value: () => "try" },
    ],
    onMount: (root) => (root.querySelector(".modal").dir = "rtl"),
  });
  localStorage.setItem(SEEN, "1");
  if (v === "try") location.hash = "#/library";
}
