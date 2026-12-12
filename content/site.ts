import { DEMO } from "@/lib/demo";

/**
 * Site-wide copy, links and flags. (master-prompt §6, §11)
 * Markers: [TODO] = Shayri still has to write it. [EDIT] = draft copy awaiting approval.
 */

/** Show the visible [TODO] / [EDIT] markers on the page. Set false before launch. */
export const SHOW_MARKERS = true;
/** Phone number is hidden by default (§6 footer). */
export const SHOW_PHONE = false;

export const site = {
  name: "Shayri Sanwaria",
  firstName: "Shayri",
  lastName: "Sanwaria",
  url: "https://shayrisanwaria.vercel.app", // [TODO] replace with the real domain
  title: "Shayri Sanwaria — Sales, Operations & Go-to-Market",
  email: "shayrisanwaria@gmail.com",
  phone: "+91 95553 90873",
  linkedin: "https://www.linkedin.com/in/shayrisanwariam8/",
  resume: "/resume.pdf",
  timezone: "Asia/Kolkata",
  mark: "SS-25", // code printed on the swatch cards (never the PANTONE® name)
  year: 2026,
} as const;

export const nav = ([
  { label: "Work", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: site.resume, download: true, suffix: "↓" },
] as const).filter((n) => !(DEMO && "download" in n)); // the PDF is left out of the static preview

export const status = {
  label: "Open to work",
  confirmed: false, // [TODO: confirm status, and from when]
};

export const hero = {
  // Slide 1 (the name screen) shows: the name, the location, the nav, and these two fields once Shayri sends them.
  // Empty = nothing is shown (no placeholder on the live site).
  heroGreeting: "" as string, // to come: a greeting line (position + colour to be given with it)
  heroBio: "" as string, // to come: a 5 to 6 word bio, Blaze Orange (24px or larger)
  location: "Bengaluru, India",
  // Kept for the "pen portrait" slide to come (it was the old second slide); also the site description for search and social.
  line: "I learn a business from the floor up: selling it, running it, launching it.", // [EDIT]
  lineIsDraft: true,
  // Not shown on the hero since Round 1 (kept as data). Wherever studies are listed they include Mesa beside NMIMS (Round 2, G4).
  meta: [
    { label: "Most recent", value: "Founder's Office, AarthaCrest Estate Advisors" },
    { label: "Studying", value: "Mesa School of Business (2025–29) · BBA Finance, NMIMS (2025–28)" },
    { label: "Focus", value: "Sales · Operations · Go-to-market" },
    { label: "Based in", value: "Bengaluru, India" },
  ],
} as const;

export const sections = {
  experience: { title: "Experience", kicker: "Internships & roles" },
  projects: { title: "Projects", kicker: "Case challenges & research" },
  numbers: { title: "By the numbers" },
  context: "Context",
  did: "What I did",
  gallery: "Gallery",
  next: { experience: "Next role", projects: "Next project" },
} as const;

/** Big count-up stats (§6.3). Numbers come only from the resume. */
export const numbers = [
  { prefix: "INR ", value: 1.4, decimals: 1, suffix: "M+", label: "revenue generated", source: "Eluno" },
  { prefix: "", value: 600, decimals: 0, suffix: "+", label: "one-on-one sales consultations", source: "Eluno" },
  { prefix: "", value: 40, decimals: 0, suffix: "%+", label: "lead-to-sale conversion", source: "Eluno" },
  { prefix: "INR ", value: 490, decimals: 0, suffix: "K+", label: "revenue built, at about 17% net margin", source: "MAST MAHEK" },
  { prefix: "1st of ", value: 30, decimals: 0, suffix: "", label: "teams in the case challenge", source: "Two Brothers Organic Farms" },
  {
    prefix: "", value: 1350, decimals: 0, suffix: "+", label: "customer conversations", source: "MAST MAHEK, Mumbai Pav Co., Salad Days, Eluno",
    // [EDIT] derived: 200+ (MAST MAHEK) + 250 (Mumbai Pav Co.) + 300 (Salad Days) + 600+ (Eluno).
    // Note: Salad Days interviews were research, so "people spoken to" may be the more accurate label.
    edit: "derived: 200 + 250 + 300 + 600. Confirm before publishing.",
  },
] as const;

export const about = {
  portraitHeading: "About",
  // Shayri's own words (Round 2; Round 4: only the first and last sentences are kept, her call). Keep "who keeps ending up where the business actually happens" word for word in any future edit.
  bio: "I'm Shayri, a student at Mesa School of Business and a finance undergraduate at NMIMS, who keeps ending up where the business actually happens. My work sits where customers meet the numbers: research, selling, go-to-market, and the operations that keep it running.",
  // Newest first. `studying: true` = what I'm studying now (About slide "Studying", JSON-LD alumniOf); the rest are listed under "Previously".
  education: [
    { id: "mesa", school: "Mesa School of Business", detail: "", dates: "2025–2029", year: "2025", studying: true },
    { id: "nmims", school: "NMIMS", detail: "BBA Finance", dates: "2025–2028", year: "2025", studying: true },
    { id: "christ-university", school: "Christ (Deemed to be University)", detail: "BBA Finance", dates: "2024–2025", year: "2024", studying: false },
    { id: "millennium-school", school: "The Millennium School", detail: "Grade 10 (2022), Grade 12 (2024)", dates: "", year: "2022", studying: false },
  ],
  labels: { studying: "Studying", previously: "Previously", skills: "Skills", languages: "Languages" },
  skills: [
    { group: "Commercial", items: ["Sales", "Negotiation", "Go-to-market strategy", "Customer management"] },
    { group: "Research", items: ["Market research", "Competitor analysis", "Consumer research"] },
    { group: "Operations", items: ["Operations management", "Problem solving"] },
    { group: "People", items: ["Leadership", "Communication", "Adaptability"] },
    { group: "Tools", items: ["Google Sheets", "Canva", "CapCut", "Lovable"] },
  ],
  languages: [
    { name: "English", level: "fluent" },
    { name: "Hindi", level: "native" },
    { name: "French", level: "beginner" },
  ],
  download: "Download resume",
};

export const contact = {
  heading: "Let's talk.", // [EDIT]
  headingIsDraft: true,
  copy: "Copy",
  copied: "Copied",
  marquee: "Sales · Operations · Go-to-market · Consumer research · Negotiation ·",
};

/**
 * Home page copy (slides 1-3: the name, About, Experience). All of it lives here. Everything is a fact from the resume;
 * nothing is invented.
 */
export const home = {
  cue: "Scroll",
  portals: [
    { id: "work", title: "Work", sub: "Internships, roles & projects", cursor: "Open" },
    { id: "education", title: "Education", sub: "Mesa · NMIMS · Christ · The Millennium School", cursor: "Open" },
  ],
  overlay: {
    close: "Close",
    hintDrag: "Drag or scroll",
    lanes: { experience: "Internships & roles", projects: "Projects", skills: "Skills", languages: "Languages" },
    view: "View",
    present: "Now",
  },
} as const;
