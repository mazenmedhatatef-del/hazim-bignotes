// Who this copy of BigNotes is for. Same code, different person:
//   …/hazim-bignotes/  → Hazim (medicine)      …/lara/  → Lara (physiotherapy)
//   …/retaj/  → Retaj (dental)                …/business/  → any business student
// Each profile gets its own storage namespace, so data never mixes.

const PROFILES = {
  hazim: {
    id: "hazim",
    ns: "bignotes", // original keys — keeps Hazim's existing data
    name: "Hazim",
    field: "medicine",
    german: true,
    student: "second-year medical student",
    tagline: "Second year, <b>sorted</b>.",
    casesLabel: "Clinical cases",
    chips: ["PDF → MCQs", "FSRS cards", "AI tutor", "Clinical cases"],
    footer: 'made for Hazim · <span style="color:var(--primary);font-weight:700">Mia san mia</span>',
    reference: "labs",
  },
  lara: {
    id: "lara",
    ns: "bignotes-lara",
    name: "Lara",
    field: "physio",
    german: false,
    student: "second-year physiotherapy (physical therapy) student",
    tagline: "Future physio, <b>in progress</b>.",
    casesLabel: "Patient cases",
    chips: ["PDF → MCQs", "FSRS cards", "AI tutor", "Patient cases"],
    footer: 'made for Lara · with love from <b style="color:var(--primary)">Ahmed</b>',
    reference: "physio",
    from: "Ahmed",
    theme: "rain",
    pet: {
      name: "Rain",
      photo: "assets/rain.jpg",
      desc: "Fluffy silver · amber eyes",
      swatch: ["url(assets/rain-sm.jpg) center/cover", "#c9963b"],
      lines: [
        "Rain believes in you.",
        "Rain says: one more card?",
        "Purr-fect progress, Lara.",
        "Rain is guarding your streak.",
        "Slow blink. That's Rain for “I love you”.",
        "Nap after this chapter? Rain insists.",
        "Rain read your notes. 10/10, would sit on them.",
      ],
    },
    message:
      "You are going to be a great physiotherapist and every time u open this website remember that I am always proud of you and will always be there for u, love u",
    lines: [
      "Small daily reps beat one heavy set. Same goes for revision.",
      "Assess, plan, treat, re-assess. Your study plan works the same way.",
      "Progressive overload works on memory too.",
      "Know the muscle: origin, insertion, action, nerve.",
      "Strong foundations, strong recovery. One lecture today.",
      "Every patient you'll help starts with today's page.",
      "Consistency is the best exercise prescription.",
    ],
  },
  retaj: {
    id: "retaj",
    ns: "bignotes-retaj",
    name: "Retaj",
    field: "dental",
    german: false,
    student: "dental (BDS) student",
    tagline: "Future dentist, <b>brilliant smile</b>.",
    casesLabel: "Dental cases",
    chips: ["PDF → MCQs", "FSRS cards", "AI tutor", "Dental cases"],
    footer: 'made for <b style="color:var(--primary)">Retaj</b> · keep smiling',
    reference: "dental",
    theme: "smile",
    pet: {
      name: "Sparkle",
      photo: "assets/tooth.svg",
      desc: "Pearly white · mint · a happy molar",
      swatch: ["url(assets/tooth.svg) center/cover", "#3bb59d"],
      lines: [
        "Sparkle says: you're doing great, Retaj!",
        "One more card? I'm all enamel ears.",
        "Brush twice, revise daily.",
        "No cavities in your knowledge today.",
        "Future Dr. Retaj, the best smile in clinic.",
        "Chew through one lecture, then rest.",
        "Molar-ly proud of you.",
      ],
    },
    lines: [
      "Small daily reviews beat one all-nighter. Like flossing.",
      "18 21 36 48: you'll read FDI like your own name.",
      "Enamel can't grow back. Good habits can.",
      "Diagnose, plan, treat, recall. Revise the same way.",
      "Every smile you'll fix starts with today's page.",
      "Know the tooth: crown, roots, canals, contacts.",
      "Consistency is the best preventive dentistry.",
    ],
  },
  business: {
    id: "business",
    ns: "bignotes-business",
    name: "Boss", // no fixed owner: the setup link (&name=…) or Settings puts the real name in
    title: "BigNotes — Business",
    field: "business",
    german: false,
    student: "undergraduate business (commerce / BBA) student",
    tagline: "Future CEO, <b>in training</b>.",
    casesLabel: "Business cases",
    chips: ["PDF → MCQs", "FSRS cards", "AI tutor", "Business cases"],
    footer: '<b style="color:var(--primary)">Business</b> edition',
    reference: "business",
    theme: "executive",
    themeOption: ["Executive", "Navy · gold", "linear-gradient(160deg,#16294a,#0a1322)", "#e0b65c"],
    lines: [
      "Small daily reviews compound. That's interest you want.",
      "Invest an hour today, collect it in the exam.",
      "Debits equal credits. Effort equals results.",
      "Know the formula, then know what the number means.",
      "Your best asset is what you remember.",
      "Cut the opportunity cost: one lecture, no phone.",
      "Every CEO started with chapter one.",
    ],
  },
  demo: {
    id: "demo",
    ns: "bignotes-demo",
    name: "Champion",
    field: "school",
    german: false,
    demo: true,
    student: "Egyptian secondary-school (Thanaweya Amma) student",
    tagline: "Every lesson, <b>exam-ready</b>.",
    casesLabel: "Step-by-step problems",
    casesShort: "Problems",
    chips: ["PDF → MCQs", "Smart flashcards", "AI tutor", "Arabic & English"],
    footer: "Live demo",
    reference: "school",
    // Fill in to show a "Get this for your center" button (international format, digits only, e.g. "201001234567")
    contact: { whatsapp: "201118237952" },
    lines: [
      "Ten questions a day beat a hundred the night before.",
      "Read it, test it, review it. That's the whole secret.",
      "Every mistake today is a mark saved in the exam.",
      "Short sessions, every day. That's how top scorers do it.",
      "Your teacher explains it once. The app keeps it fresh.",
      "One lesson today. Tomorrow you'll thank yourself.",
      "Bubble sheet ready? Practise like it's the real exam.",
    ],
  },
};
// the demo lives at …/bignotes-demo/
PROFILES["bignotes-demo"] = PROFILES.demo;

function detect() {
  try {
    const q = new URLSearchParams(location.search).get("for");
    if (q && PROFILES[q]) return PROFILES[q];
    const segs = location.pathname.toLowerCase().split("/").filter(Boolean);
    for (const s of segs) if (PROFILES[s]) return PROFILES[s];
  } catch {}
  return PROFILES.hazim;
}

export const PROFILE = detect();
/** Namespaced storage key, e.g. key("settings") → "bignotes.settings" / "bignotes-lara.settings" */
export const key = (k) => `${PROFILE.ns}.${k}`;
export const isPhysio = PROFILE.field === "physio";
export const isSchool = PROFILE.field === "school";
export const isDental = PROFILE.field === "dental";
export const isBusiness = PROFILE.field === "business";

// Demo: the center's name comes from the link (?center=El-Nour) and is remembered on this device.
function readCenter() {
  if (!PROFILE.demo) return "";
  try {
    const q = new URLSearchParams(location.search).get("center");
    const clean = (q || "").replace(/[<>"'&`]/g, "").replace(/[-_+]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40);
    if (clean) localStorage.setItem(key("center"), clean);
    return localStorage.getItem(key("center")) || "";
  } catch {
    return "";
  }
}
export const CENTER = readCenter();
if (PROFILE.demo) PROFILE.footer = CENTER ? `Live demo for <b style="color:var(--primary)">${CENTER}</b>` : "Live demo";
