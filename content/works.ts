/**
 * All projects. (master-prompt §6)
 * `group` keeps internships/roles and projects apart everywhere they are listed:
 *   "experience" = internships & roles (resume: EXPERIENCE)
 *   "projects"   = case challenges & research (resume: PROJECTS AND AWARDS)
 * Lists are newest first within each group.
 * `context: null` = [TODO] Shayri to write 1–2 lines on what the company/project is.
 */

export type Group = "experience" | "projects";

export type Work = {
  slug: string;
  group: Group;
  name: string; // as shown on the Work rows
  fullName: string;
  role: string;
  sector: string | null; // null = [TODO] Shayri to supply
  year: string;
  dates: string;
  metric: string; // shown on row hover
  context: string | null; // [TODO] when null
  contextTodo: string;
  /** Official website of the place. null = [TODO] Shayri to confirm the URL (never guessed). */
  website: string | null;
  /** link text; "Visit site" when absent (MAST MAHEK has no site, its link is Instagram) */
  websiteLabel?: string;
  bullets: string[];
  /**
   * Pictures on the case page (Shayri, Round 3):
   *   hero    "image" = the wide picture with its slot label, "blank" = the same space with no label (room for a picture to be dropped
   *           in), "none" = no hero at all
   *   gallery false   = no gallery on the page
   */
  hero: "image" | "blank" | "none";
  gallery: boolean;
  summary: string; // for <meta description>
};

export const works: Work[] = [
  {
    slug: "aarthacrest",
    group: "experience",
    name: "AarthaCrest",
    fullName: "AarthaCrest Estate Advisors LLP",
    role: "Founder's Office",
    sector: "Real estate",
    year: "2026",
    dates: "Nov 2026 – Dec 2026",
    metric: "Dubai property investor event",
    context:
      "AarthaCrest is a Bengaluru-based real estate consultancy that helps first-time homebuyers, investors and sellers buy and sell new apartments, with simple, transparent, personalized guidance.",
    contextTodo: "1–2 lines on what AarthaCrest is",
    website: null,
    bullets: [
      "Worked in the founder's office in a sales role at a real estate company.",
      "Made sales calls to 50+ buyers, converted two of them, and worked with DAMAC.",
      "Helped organize and host an investor event, which is still in process, bringing together around 100 to 150 hot leads of customers who want to either buy to live there or as an investment in Dubai properties.",
    ],
    hero: "blank",
    gallery: false,
    summary: "Founder's Office sales role at a real estate company: buyer calls and a Dubai property investor event.",
  },
  {
    slug: "mumbai-pav-co",
    group: "experience",
    name: "Mumbai Pav Co.",
    fullName: "Mumbai Pav Co.",
    role: "Operations Trainee",
    sector: "Food & beverage",
    year: "2026",
    dates: "Sep 2026 – Nov 2026",
    metric: "300+ customers surveyed",
    context:
      "Mumbai Pav Co. is a Bengaluru-based quick-service restaurant brand, founded in 2024, that serves Mumbai street food like vada pav and pav bhaji at mass-premium prices. It sells through its own store and delivery apps like Swiggy and Zomato, under the tagline \"India ka Fast Food.\"",
    contextTodo: "1–2 lines on what Mumbai Pav Co. is",
    website: "https://www.mumbaipav.co/",
    bullets: [
      "Stepped in to run the outlet floor on day one of a staff strike.",
      "Built and launched two festival menus, scoring ideas on novelty, margin, average order value and brand fit.",
      "Collected feedback from 300+ customers to guide menu development.",
      "Took a private-label soda from brief to a shortlist of contract manufacturers.",
      "Rewrote 8–10 standard operating procedures (SOPs) to standardize kitchen and packaging work.",
    ],
    hero: "image",
    gallery: true,
    summary: "Operations trainee: ran the floor on day one of a staff strike, launched a festival menu and rewrote SOPs.",
  },
  {
    slug: "fillo-bakes",
    group: "experience",
    name: "Fillo Bakes",
    fullName: "Fillo Bakes",
    role: "Founder's Office Intern",
    sector: "Bakery",
    year: "2026",
    dates: "May 2026 – Jul 2026",
    metric: "2 bakeries on bikes",
    context:
      "Fillo Bakes is an eggless Japanese bakery in Bengaluru that bakes four kinds of shokupan (Japanese milk bread), from ₹200 a loaf. Customers order on its website and pick a two-hour delivery slot, and its range also includes fruit sandos and a Japanese curry strudel.",
    contextTodo: "1–2 lines on what Fillo Bakes is",
    website: "https://www.fillobakes.com/",
    bullets: [
      "Planned and executed go-to-market for new bakery launches, two mobile bakeries on bikes, and bakery activations aimed at travellers.",
      "Benchmarked four competing bakeries to shape launch decisions.",
      "Ran packing, dispatch and day-to-day operations of the bike-based bakery.",
      "Built brand visibility for the mobile format, earning newspaper coverage, and helped drive significant revenue and marketplace growth.",
    ],
    hero: "none",
    gallery: false,
    summary: "Founder's Office intern: go-to-market for new bakery launches and two mobile bakeries on bikes.",
  },
  {
    slug: "eluno",
    group: "experience",
    name: "Eluno",
    fullName: "Eluno",
    role: "Sales Intern",
    sector: "Consumer / D2C",
    year: "2026",
    dates: "Feb 2026 – Mar 2026",
    metric: "INR 1.4M+ revenue",
    context:
      "Eluno is building India's premium eyewear destination, a design-first, fashion-forward alternative to Western luxury brands for the modern Indian consumer. It sells curated eyeglass and sunglass frames and lenses, now open at 9 stores in Bengaluru, with personalised in-store styling sessions and precision eye tests.",
    contextTodo: "one line on what Eluno sells",
    website: "https://eluno.co/",
    bullets: [
      "Held one-on-one consultations with 600+ customer leads and converted 40%+ into sales, generating INR 1.4 million+ in revenue.",
    ],
    hero: "image",
    gallery: false,
    summary: "Sales intern: 600+ one-on-one consultations, 40%+ conversion, INR 1.4 million+ in revenue.",
  },
  {
    slug: "mast-mahek",
    group: "experience",
    name: "MAST MAHEK",
    fullName: "MAST MAHEK",
    role: "Co-founder",
    sector: "Consumer / D2C",
    year: "2025",
    dates: "Aug 2025 – Oct 2025",
    metric: "INR 490K+ revenue",
    context: "MAST MAHEK is a premium traditional candle brand with Indian scents such as mogra and jasmine.",
    contextTodo: "one line on what MAST MAHEK is",
    website: "https://www.instagram.com/mastmahek.in/", // no website: the Instagram handle mastmahek.in
    websiteLabel: "Instagram ↗",
    bullets: [
      "Built the venture to INR 490,000+ in revenue at about 17% net margin, starting from 200+ in-person customer conversations.",
      "Closed 5 B2B deals (about 20% of revenue); website sales added about 10%.",
      "Ran sales and on-ground operations: evaluated 8+ vendors, onboarded the top 2, and managed deliveries to customers nationwide.",
    ],
    hero: "image",
    gallery: true,
    summary: "Co-founder: built the venture to INR 490K+ in revenue at about 17% net margin.",
  },
  {
    slug: "two-brothers",
    group: "projects",
    name: "Two Brothers",
    fullName: "Two Brothers Organic Farms case challenge",
    role: "Case Challenge",
    sector: null,
    year: "2026",
    dates: "Feb 2026 – Mar 2026",
    metric: "1st of 30 teams",
    context: null,
    contextTodo: "1–2 lines on the Two Brothers Organic Farms challenge",
    website: null,
    bullets: [
      "Led a 5-week new product sprint from market diagnosis to product design, go-to-market and execution. Ranked 1st among 30 teams.",
      "Benchmarked competitors and mapped SKU price tiers to find white space, then defined the target segment, JTBD, pricing and packaging.",
      "Structured an INR 1 crore GTM budget by spend block and KPI (as part of the challenge).",
    ],
    hero: "image",
    gallery: true,
    summary: "Led a 5-week new product sprint and ranked 1st among 30 teams in the Two Brothers Organic Farms case challenge.",
  },
  {
    slug: "salad-days",
    group: "projects",
    name: "Salad Days",
    fullName: "Salad Days project",
    role: "Project",
    sector: "Food & wellness",
    year: "2025",
    dates: "2025",
    metric: "300 people interviewed",
    context: null,
    contextTodo: "1–2 lines on the Salad Days project",
    website: null,
    bullets: [
      "Spoke to 300 people to map high-impact offline touchpoints for health-conscious urban consumers, building recall and trust with zero added media spend. Placed 6th.",
      "Benchmarked wellness and food brands winning recall offline and turned the findings into hybrid online-offline visibility strategies. Selected to present to the founder.",
    ],
    hero: "image",
    gallery: true,
    summary: "Spoke to 300 people to map offline touchpoints for health-conscious consumers; selected to present to the founder.",
  },
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
export const byGroup = (g: Group) => works.filter((w) => w.group === g);
/** Next entry within the same group, wrapping round. */
export const nextWork = (w: Work) => {
  const list = byGroup(w.group);
  return list[(list.indexOf(w) + 1) % list.length];
};
