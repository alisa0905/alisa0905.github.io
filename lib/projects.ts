import type { AssetName } from "./assets";
import type { Tool } from "@/components/ToolIcon";

/* ------------------------------------------------------------------
   Every project on the site lives here. To add or edit a project,
   change this file: the home page, the work page and the case study
   pages all read from it. Projects show in this order.
   ------------------------------------------------------------------ */

export type Category = "Freelance" | "Design Tests" | "Jabrni" | "Amana Homes" | "Quotify" | "Personal & Uni";

export const CATEGORIES: { name: Category; color: string; dates: string }[] = [
  { name: "Freelance", color: "#e173ae", dates: "Aug 2026 – Present" },
  { name: "Design Tests", color: "#7cb9e4", dates: "Nov 2026" },
  { name: "Jabrni", color: "#f3c11b", dates: "Mar 2026 – Aug 2026" },
  { name: "Amana Homes", color: "#b83244", dates: "2025 – 2026" },
  { name: "Quotify", color: "#e77f23", dates: "2025 – 2026" },
  { name: "Personal & Uni", color: "#518c2d", dates: "2023 – 2025" },
];

export type Block =
  | { type: "text"; title?: string; body: string[] }
  /** Key numbers written out as text, e.g. research or results. `compare` is an optional second value to set against. */
  | { type: "facts"; title: string; intro?: string; items: { value: string; label: string; compare?: string }[]; note?: string }
  | { type: "image"; asset: AssetName; alt: string; span?: "full" | "half" | "third" | "twoThirds"; bg?: string; pad?: boolean }
  | { type: "compare"; before: { asset: AssetName; alt: string; text?: string }; after: { asset: AssetName; alt: string; text?: string } }
  /** A grid of small vector elements on coloured tiles */
  | { type: "elements"; bg: string; items: { asset: AssetName; label: string }[] };

export type Project = {
  slug: string;
  title: string;
  /** Short label shown on cards, e.g. "Website" */
  type: string;
  client: string;
  category: Category;
  year: string;
  /**
   * When the project happened, shown on the Work timeline, e.g. "Sep 2026" or "Sep 2025 – May 2026".
   * Leave out if unknown: the timeline then shows just the year.
   */
  when?: string;
  /** Start month as "YYYY-MM", used to order the timeline. */
  start?: string;
  role: string[];
  tools: Tool[];
  /** Extra tools without an icon, shown as plain labels (e.g. "Claude Code", "Next.js"). */
  stack?: string[];
  /** Main colour used for the card and the case study header */
  color: string;
  /** Text colour on top of `color` */
  ink: string;
  /** Card + case study cover image */
  cover: { asset: AssetName; fit?: "cover" | "contain"; bg?: string };
  /** Live site address (shown as a link when set) */
  siteUrl?: string;
  links?: { label: string; href: string }[];
  featured?: boolean;
  /** Big result numbers shown at the top of the project page, e.g. { value: "600+", label: "LinkedIn followers" } */
  stats?: { value: string; label: string }[];
  blocks: Block[];
};

export const PROJECTS: Project[] = [
  {
    slug: "good-buggies",
    title: "Good Buggies",
    type: "Website",
    client: "Good Buggies",
    category: "Freelance",
    year: "2026",
    when: "Nov 2026",
    start: "2026-11",
    role: ["Website design", "Development"],
    tools: ["claude"],
    stack: ["Claude Code", "Supabase", "Cloudflare Pages"],
    color: "#1f4d2b",
    ink: "#ffffff",
    cover: { asset: "golf-home" },
    links: [{ label: "Visit the site", href: "https://alexey-golf-carts.pages.dev/" }],
    blocks: [
      {
        type: "text",
        body: [
          "A showroom website for a golf cart business in the UAE, in English, Arabic and Russian. The owner adds carts from his phone through a simple Russian-first admin page, and the site translates each listing into all three languages.",
          "Built with Claude Code, with an accessibility button on every page and 156 automatic checks, all on free hosting.",
        ],
      },
    ],
  },
  {
    slug: "furchild-assessment",
    title: "Furchild",
    type: "Design test · Ads, print, social",
    client: "Furchild Pet Nutrition · Graphic Designer test",
    category: "Design Tests",
    year: "2026",
    when: "Nov 2026",
    start: "2026-11",
    role: ["Ad design", "Print", "Social media"],
    tools: ["figma", "photoshop", "illustrator", "claude", "gemini"],
    color: "#39674d",
    ink: "#fff5e9",
    cover: { asset: "furchild-2" },
    blocks: [
      { type: "image", asset: "furchild-1", alt: "Graphic Designer test assignment, cover", span: "full" },
      { type: "image", asset: "furchild-2", alt: "Task 1: one ad idea in four versions, for the feed and Stories", span: "full" },
      { type: "image", asset: "furchild-3", alt: "Task 2: reading the ad results", span: "full" },
      { type: "image", asset: "furchild-4", alt: "Task 3: Single Ingredient Treats freezer wobbler", span: "full" },
      { type: "image", asset: "furchild-5", alt: "Task 4: Switching to Furchild in 7 days, a WhatsApp guide", span: "full" },
      { type: "image", asset: "furchild-6", alt: "Task 5: reworking a transformation post", span: "full" },
    ],
  },
  {
    slug: "nexus-solutions-assessment",
    title: "Mullion Solutions",
    type: "Design test · Brand identity",
    client: "Nexus Solutions · Brand Designer test",
    category: "Design Tests",
    year: "2026",
    when: "Nov 2026",
    start: "2026-11",
    role: ["Naming", "Brand identity"],
    tools: ["figma", "claude"],
    color: "#f4bc43",
    ink: "#000000",
    cover: { asset: "nexus-4" },
    blocks: [
      { type: "image", asset: "nexus-1", alt: "Brand Designer Assessment, cover", span: "full" },
      { type: "image", asset: "nexus-2", alt: "Name and slogan: mullion, the team behind your team", span: "full" },
      { type: "image", asset: "nexus-3", alt: "Colours and typography", span: "full" },
      { type: "image", asset: "nexus-4", alt: "Logo and sub-brand marks", span: "full" },
      { type: "image", asset: "nexus-5", alt: "Business card and an event post", span: "full" },
      { type: "image", asset: "nexus-6", alt: "Process and thinking", span: "full" },
    ],
  },
  {
    slug: "major-developments",
    title: "Ice Beach",
    type: "Design test · Social, deck, gifts",
    client: "Major Developments · Design test",
    category: "Design Tests",
    year: "2026",
    when: "Nov 2026",
    start: "2026-11",
    role: ["Social media", "Investor deck", "Gift packaging"],
    tools: ["figma", "gemini", "claude"],
    color: "#cfe4f4",
    ink: "#0e2c4a",
    cover: { asset: "major-cover" },
    blocks: [
      {
        type: "text",
        body: [
          "A design test for Major Developments, a property developer in the UAE. The project was Ice Beach, which they sell as the first ice-inspired beachfront project.",
          "I made three things: launch posts for Instagram, an investor deck on why to buy in the UAE, and branded gift candles.",
        ],
      },
      { type: "image", asset: "major-1", alt: "Instagram post: First Ice-Inspired Project, from 1.45M AED with 10%+ ROI", span: "third" },
      { type: "image", asset: "major-2", alt: "Instagram post: Discover Ice Beach, with three interior photos", span: "third" },
      { type: "image", asset: "major-3", alt: "Instagram post: Discover Ice Beach over a frosted view of the towers", span: "third" },
      {
        type: "text",
        title: "Launch posts",
        body: [
          "Everything sits behind frosted glass and ice texture, so the name explains itself before anyone reads a word. The palette stays pale blue and white to feel cool and calm.",
          "Each post says one thing. The first leads with the price and return (from 1.45M AED, 10%+ ROI). The second shows the homes inside. The third is just the name.",
        ],
      },
      {
        type: "facts",
        title: "Why the UAE?",
        intro: "The deck opened with the big picture for overseas buyers: the UAE sits between Europe, Asia and Africa, and its economy keeps growing.",
        items: [
          { value: "66%", label: "of the world's population lives within an eight-hour flight" },
          { value: "£380B", label: "economy, with real GDP up 6.2% in 2025" },
          { value: "+6.8%", label: "non-oil growth in 2025, so it isn't only about oil" },
          { value: "#9", label: "in the world for foreign investment in 2025, a record for the 4th year running" },
          { value: "291", label: "direct flight destinations from Dubai" },
          { value: "110", label: "countries connected, with 38 strategic trade partnerships" },
        ],
        note: "Sources: FCSC/WAM (May 2026), UAE Foreign Direct Investment Report 2026, Ministry of Investment / UNCTAD, u.ae.",
      },
      {
        type: "facts",
        title: "RAK vs London",
        intro: "The deck was written for buyers in the UK, with prices in pounds, so the second slide put Ras Al Khaimah next to London, number for number.",
        items: [
          { value: "£291k", compare: "£550k", label: "average property price, RAK vs London" },
          { value: "+9%", compare: "−3%", label: "price change over 12 months" },
          { value: "5.3%", compare: "5.1%", label: "gross rental yield" },
          { value: "86.6", compare: "44.4", label: "safety index 2026" },
          { value: "2%", compare: "5%+", label: "transfer fee vs UK stamp duty" },
          { value: "0%", label: "personal income tax, plus 100% foreign freehold in set areas" },
          { value: "10 yrs", label: "Golden Visa for property over AED 2M, with family sponsorship" },
          { value: "3.5M", label: "yearly visitors expected by 2030, up from 670k in the first half of 2026" },
        ],
        note: "Sources: ValuStrat RAK VPI Q2 2026, ONS / HM Land Registry, Numbeo 2026, RAKTDA H1 2026, Reuters. £1 ≈ AED 4.91.",
      },
      {
        type: "text",
        title: "Gift candles",
        body: [
          "The last part was a branded gift. I tried a few directions, all shown as AI mockups.",
          "The first carries the ice idea straight into an object: a clear, chunky glass candle with the Ice Beach logo in a frosted box.",
        ],
      },
      { type: "image", asset: "major-4", alt: "Ice Beach candle in clear glass next to its frosted box", span: "third" },
      { type: "image", asset: "major-5", alt: "The Ice Beach candle lit, with the sea behind it", span: "third" },
      { type: "image", asset: "major-14", alt: "Close-up of the Ice Beach logo on the glass", span: "third" },
      {
        type: "text",
        body: [
          "The second is a cube candle cut with soft, pebble-like holes, so the flame glows through the sides. It comes in a white MAJOR box with a round window that shows a marble texture inside.",
        ],
      },
      { type: "image", asset: "major-6", alt: "Cube candle with organic cut-outs on a travertine block", span: "half" },
      { type: "image", asset: "major-7", alt: "The cube candle lit in warm sunlight", span: "half" },
      { type: "image", asset: "major-8", alt: "MAJOR box lifting off the cube candle", span: "third" },
      { type: "image", asset: "major-9", alt: "Close-up of the embossed MAJOR logo and marble window", span: "third" },
      { type: "image", asset: "major-10", alt: "The cube candle lit in a living room at night", span: "third" },
      {
        type: "text",
        body: [
          "The third is calmer and more classic: a cream candle with a wooden lid, in a box printed inside with arches and palms.",
        ],
      },
      { type: "image", asset: "major-11", alt: "Cream MAJOR candle with its open box printed with arches", span: "third" },
      { type: "image", asset: "major-12", alt: "The cream candle lit on a wooden coaster", span: "third" },
      { type: "image", asset: "major-13", alt: "The box opened flat around the candle, with a line pattern inside", span: "third" },
    ],
  },
  {
    slug: "cloud-castle",
    title: "Cloud Castle",
    type: "Website",
    client: "Cloud Castle",
    category: "Freelance",
    year: "2026",
    when: "Sep 2026",
    start: "2026-09",
    role: ["Website design", "Development"],
    tools: ["figma"],
    color: "#7c53e8",
    ink: "#ffffff",
    cover: { asset: "cc-mock-devices" },
    siteUrl: "cloudcastle.co",
    links: [{ label: "cloudcastle.co", href: "https://cloudcastle.co" }],
    featured: true,
    blocks: [
      {
        type: "text",
        body: [
          "A new storefront for Cloud Castle, a women's fashion label. The site is a castle you climb down through: sky and clouds, a balcony railing, the pearl room of products, the founder's two arches, another balcony, the newsletter, and the plum foundations in the footer.",
          "Designed in Figma and built as a custom storefront, with Shopify handling products and checkout.",
        ],
      },
      { type: "image", asset: "cc-web-shop", alt: "Shop page", span: "half" },
      { type: "image", asset: "cc-web-product", alt: "Product page", span: "half" },
      { type: "image", asset: "cc-mock-phones", alt: "Homepage, shop and product page on mobile", span: "full" },
      { type: "image", asset: "cc-web-about", alt: "Our Story page", span: "full" },
    ],
  },
  {
    slug: "b1-properties-social-system",
    title: "B1 Properties",
    type: "Instagram · Interim designer",
    client: "B1 Properties",
    category: "Freelance",
    year: "2026",
    when: "Aug 2026",
    start: "2026-08",
    role: ["Interim design support", "Instagram templates", "Website audit"],
    tools: ["figma"],
    color: "#111110",
    ink: "#ecedd8",
    cover: { asset: "s03-posts" },
    featured: true,
    blocks: [
      {
        type: "text",
        body: [
          "B1 Properties is a Dubai luxury real estate brokerage selling some of the city's most exclusive addresses, from signature villas on Palm Jumeirah to branded residences like Bvlgari Mansions on Jumeirah Bay Island.",
          "I was brought on as interim design support while they hired a graphic designer, to elevate their branding as their in-house designer was leaving. Their existing templates were consistent, but they'd started to feel outdated and didn't read as recognizably B1. There was also a functional gap: no carousel format existed, and nothing was editable, so every new post needed a designer to build it from scratch.",
        ],
      },
      { type: "image", asset: "s18-grid", alt: "Moodboard: colour and texture, white space, masking, geometric shapes", span: "full", bg: "#111110", pad: true },
      {
        type: "text",
        body: [
          "In under a week, I designed a new set of Figma templates across multiple formats, including carousels, and made them fully editable so their team could keep the brand running without a full-time designer. For the visual direction, I looked to architecture: B1's own logo already features an arch, so I pulled that shape through as a recurring element across the templates, tying the new system back to both their brand mark and the architectural character of the properties they sell.",
          "The result is a template system that reads as more recognizably B1, covers more content types than before, and doesn't depend on a designer to keep running.",
          "Alongside the posts, carousels and Stories, I put together a playbook covering eight UAE occasions, audited the live website against reference sites and helped redesign its weakest elements, and produced a design assessment for Bvlgari Mansions with a mood board, color and type system, and five layouts.",
        ],
      },
      { type: "image", asset: "s03-posts", alt: "Static posts and stories", span: "full", bg: "#111110", pad: true },
      { type: "image", asset: "s10-a", alt: "Carousel", span: "half" },
      { type: "image", asset: "s10-b", alt: "Carousel", span: "half" },
      { type: "image", asset: "s10-c", alt: "Carousel", span: "half" },
      { type: "image", asset: "s10-d", alt: "Carousel", span: "half" },
      { type: "image", asset: "s08-top", alt: "Holiday Instagram stories", span: "full", bg: "#111110", pad: true },
      { type: "image", asset: "s08-bottom", alt: "More holiday Instagram stories", span: "full", bg: "#111110", pad: true },
    ],
  },
  {
    slug: "b1-company-profile",
    title: "B1 Company Profile",
    type: "Company profile",
    client: "B1 Properties",
    category: "Freelance",
    year: "2026",
    when: "Aug 2026",
    start: "2026-08",
    role: ["Editorial design"],
    tools: ["figma"],
    color: "#9cc3e0",
    ink: "#111110",
    cover: { asset: "s05-new" },
    blocks: [
      {
        type: "compare",
        before: {
          asset: "s05-old",
          alt: "Old B1 company profile pages",
          text: "The old B1 Properties company profile didn't match the brand's ultra-luxury positioning at a design level. Pages leaned on dense paragraphs, small decorative line motifs that felt like leftover template flourishes, and photography boxed into standard blocks instead of leading the page.",
        },
        after: {
          asset: "s05-new",
          alt: "New B1 company profile pages",
          text: "The new profile breaks the same content into shorter, more scannable passages and lets photography lead each page. Bold pull quotes give key statements, like the CEO's message, real weight, and B1's own arch motif now runs through the design as large architectural shapes behind key photography, instead of the small line work before. The result reads as premium and considered rather than templated.",
        },
      },
    ],
  },
  {
    slug: "theorem-partners",
    title: "Theorem Partners",
    type: "Brand identity",
    client: "Theorem Partners",
    category: "Freelance",
    year: "2026",
    when: "Aug 2026",
    start: "2026-08",
    role: ["Logo", "Brand identity", "Mini style guide"],
    tools: ["figma", "illustrator"],
    color: "#08322b",
    ink: "#c4b29e",
    cover: { asset: "s02-logo", fit: "contain", bg: "#08322b" },
    featured: true,
    blocks: [
      {
        type: "text",
        body: [
          "Theorem Partners needed a brand identity built from scratch for a UAE/London executive recruitment firm working with senior clients, the kind of positioning that couldn't get away with generic recruiter branding like arrows and people icons.",
          "Rather than default to those clichés, I explored a mathematical visual language, working through monograms and non-text marks built around mathematical elements, since executive search is fundamentally precision work: matching the right person to the right role. That concept carried through the full identity.",
          "I presented several directions so the client could give feedback early, then delivered the logo and mini style guide working solo and directly with the founder. This project later extended into designing creatives for his tailoring company.",
        ],
      },
      { type: "image", asset: "s02-spiral", alt: "Golden-ratio spiral construction", span: "third", bg: "#08322b", pad: true },
      { type: "image", asset: "s06-bigp", alt: "TP monogram", span: "twoThirds", bg: "#e9d7c3", pad: true },
      { type: "image", asset: "s06-white", alt: "Logo on white", span: "half", bg: "#e9d7c3", pad: true },
      { type: "image", asset: "s06-green", alt: "Logo on green", span: "half", bg: "#e9d7c3", pad: true },
      { type: "image", asset: "s06-wine", alt: "Logo on wine", span: "half", bg: "#e9d7c3", pad: true },
      { type: "image", asset: "s06-black", alt: "Logo on black", span: "half", bg: "#e9d7c3", pad: true },
      { type: "image", asset: "s06-mark", alt: "Monogram on white", span: "half", bg: "#e9d7c3", pad: true },
      { type: "image", asset: "s06-grid", alt: "Monogram clear-space grid", span: "half", bg: "#e9d7c3", pad: true },
    ],
  },
  {
    slug: "marco-oro",
    title: "Marco Oro",
    type: "Print",
    client: "Marco Oro Tailoring",
    category: "Freelance",
    year: "2026",
    when: "Aug 2026",
    start: "2026-08",
    role: ["Business card", "Roll-up banner", "Brochure"],
    tools: ["illustrator"],
    color: "#f9f3e7",
    ink: "#1e1e1e",
    cover: { asset: "s07-cards", fit: "contain", bg: "#e8dcc4" },
    blocks: [
      {
        type: "text",
        body: [
          "Marco Oro came through the same client relationship as Theorem Partners. The existing branding materials a business card, and roll-up banner, weren't actually print-ready, so this was a redesign rather than a from-scratch build: I got them production-ready while slightly elevating the brand along the way.",
          "Since tailoring calls for a different register than executive recruitment, warmer and more tactile than the precision-driven identity I built for Theorem, that shift carried through the redesigned set so the brand felt consistent whether someone was holding the business card or standing in front of the banner at a fitting.",
        ],
      },
      { type: "image", asset: "s07-logo", alt: "Marco Oro logo", span: "full", bg: "#f9f3e7", pad: true },
      { type: "image", asset: "s07-banner", alt: "Roll-up banner", span: "third", bg: "#e8dcc4", pad: true },
      { type: "image", asset: "s07-cards", alt: "Business cards, front and back", span: "twoThirds", bg: "#e8dcc4", pad: true },
    ],
  },
  {
    slug: "shams-tv",
    title: "Shams TV",
    type: "Website redesign · Prototype",
    client: "Shams TV (شمس) · concept, not used",
    category: "Jabrni",
    year: "2026",
    when: "May – Jul 2026",
    start: "2026-05",
    role: ["Research", "Art direction", "UI/UX", "Copy direction", "Front-end build (with Claude Code)"],
    tools: [],
    stack: ["Claude Code", "Next.js", "Tailwind CSS", "Three.js"],
    color: "#110d3c",
    ink: "#ffffff",
    cover: { asset: "shams-mock-devices" },
    blocks: [
      {
        type: "text",
        body: [
          "Shams TV (شمس) is an Arabic-language satellite and digital news channel based in Erbil. Its on-air graphics are strong: midnight navy, yellow, confident Arabic type. Its website wasn't. The homepage is a stack of same-sized card grids, the \u201cEn\u201d button opens a different company's site, and the live-stream page is one small video in an empty page.",
          "The goal was a website as good as the broadcast: premium, editorial and cinematic. Arabic first, with English and Sorani Kurdish to follow, and fast on the mid-range Android phones most of the audience uses.",
        ],
      },
      {
        type: "compare",
        before: { asset: "shams-before-home", alt: "The original Shams TV homepage" },
        after: { asset: "shams-home", alt: "The redesigned homepage hero: a bazaar video behind the headline \u201cWhere truth rises\u201d" },
      },
      {
        type: "text",
        body: [
          "I kept the navy, gold and sun instead of rebranding. Every regional competitor (Rudaw, Kurdistan24, Al Jazeera, Al Arabiya, BBC Arabic) is white with red or orange accents, so Shams's dark navy and gold already stood out. The direction was \u201cthe broadcast, grown up\u201d.",
          "The site is built on one idea: Shams means \u201csun\u201d. The headline is حيثُ تُشرقُ الحقيقة, \u201cWhere truth rises\u201d, and gold only appears where light would fall. Arabic gets the same weight as English, never a small caption underneath. And instead of repeating one grid, the homepage tells a story: no two sections in a row share a layout.",
        ],
      },
      { type: "image", asset: "shams-trending", alt: "Trending section with a rotating regional weather widget", span: "full" },
      { type: "image", asset: "shams-manifesto", alt: "The manifesto: Journalism that doesn't wait for permission", span: "half" },
      { type: "image", asset: "shams-live", alt: "Live Now: five channels, one newsroom", span: "half" },
      { type: "image", asset: "shams-bento", alt: "Sections bento with large Arabic letters as background art", span: "full" },
      { type: "image", asset: "shams-before-mobile", alt: "Original homepage on mobile", span: "half", bg: "#e9e7f3", pad: true },
      { type: "image", asset: "shams-mobile", alt: "Redesigned homepage on mobile", span: "half", bg: "#2a2363", pad: true },
      {
        type: "text",
        body: [
          "Research came before building: an audit of the live site, teardowns of 6 regional competitors and 7 global editorial sites, plus type, accessibility and performance research. One finding changed the plan. Tajawal, the Arabic font I started with, is missing 8 of the 9 letters Sorani Kurdish needs, so the type system has to change before Kurdish goes live.",
          "I designed and built a working prototype of the homepage with Claude Code, plus a 14-document research library for the full rebuild. The redesign wasn't used in the end, but the research shaped how I approach multi-language design. The biggest lesson: test fonts against every language before designing with them.",
        ],
      },
    ],
  },
  {
    slug: "jabrni-brand-identity",
    title: "Jabrni",
    type: "Brand identity",
    client: "Jabrni",
    category: "Jabrni",
    year: "2026",
    when: "Mar 2026",
    start: "2026-03",
    role: ["Brand identity", "Logo system", "Stationery", "Social media"],
    tools: ["figma", "motion"],
    color: "#141211",
    ink: "#ecedd8",
    cover: { asset: "s24-grid" },
    featured: true,
    stats: [{ value: "15+", label: "client projects designed at Jabrni" }],
    blocks: [
      {
        type: "text",
        body: [
          "Jabrni begins with a simple idea: talk to me.",
          "Every project starts with a conversation. An understanding of what the client needs and what stands in their way.",
          "Jabrni exists to make digital work feel less scattered. Brands often rely on too many tools, too many platforms, and too many disconnected workflows. Jabrni brings these pieces together into a single, coherent system.",
          "From websites to social media to AI automation, each solution is shaped around the client.",
          "Logo and icon system with service sub-logos, a warm gradient visual language, stationery and business cards, and social templates carrying the system into practice. Delivered with brand guidelines covering logo usage, contrast rules, and colour boundaries so the identity holds up without me in the room.",
        ],
      },
      { type: "image", asset: "s24-grid", alt: "Jabrni moodboard and brand imagery", span: "full" },
      { type: "image", asset: "s24-a", alt: "Jabrni logo variations", span: "half" },
      { type: "image", asset: "s24-b", alt: "Jabrni website header", span: "half" },
      { type: "image", asset: "s20-a", alt: "Jabrni icon usage", span: "half" },
      { type: "image", asset: "s20-b", alt: "Jabrni sub-logos", span: "half" },
      { type: "image", asset: "s20-letter", alt: "Jabrni letterhead", span: "third", bg: "#1b1816", pad: true },
      { type: "image", asset: "s20-grads", alt: "Jabrni gradient system", span: "third", bg: "#1b1816", pad: true },
      { type: "image", asset: "s20-cards", alt: "Jabrni business cards", span: "third", bg: "#1b1816", pad: true },
      { type: "image", asset: "s01-feed-a", alt: "Instagram post: Who are we?", span: "third", bg: "#1b1816", pad: true },
      { type: "image", asset: "s01-feed-b", alt: "Instagram post: recent client work", span: "third", bg: "#1b1816", pad: true },
      { type: "image", asset: "s01-reel", alt: "Instagram reel", span: "third", bg: "#1b1816", pad: true },
    ],
  },
  {
    slug: "sidani-art",
    title: "SIDANI.ART",
    type: "Website concepts · Not used",
    client: "Nemr Sidani · concepts, not used",
    category: "Jabrni",
    year: "2026",
    when: "Apr – Jun 2026",
    start: "2026-04",
    role: ["Visual identity", "Web design"],
    tools: ["figma"],
    color: "#e6dcd4",
    ink: "#191717",
    cover: { asset: "sidani-mock-hero" },
    blocks: [
      {
        type: "text",
        body: [
          "For this multimedia artist's portfolio website, I started with a bold, colorful direction. Since his work leans heavily on doodles and sketches, I built the landing experience as an \u201cartist's table\u201d: sketches, notes and photos scattered across a desk, so scrolling in felt like peeking straight into his sketchbook.",
        ],
      },
      { type: "image", asset: "sidani-ideas", alt: "Concept board: core interaction, tagging system and interaction sketches", span: "full" },
      { type: "image", asset: "sidani-inspiration", alt: "Visual inspiration: collage, positioning, colours and type", span: "full" },
      { type: "image", asset: "sidani-wireframes", alt: "Concept 1 wireframes with notes on each section's animation", span: "full" },
      { type: "image", asset: "sidani-mock-laptop", alt: "Concept 1: featured work section", span: "half" },
      { type: "image", asset: "sidani-mock-columns", alt: "Concept 1: the full homepage", span: "half" },
      {
        type: "text",
        body: [
          "He wanted something more refined instead, closer to a gallery, and sent references of grand gallery halls. So I pivoted the whole direction: a minimal, gallery-style layout built from his references, framed pieces on clean walls and generous whitespace.",
        ],
      },
      { type: "image", asset: "sidani-client-refs", alt: "The client's gallery references", span: "full" },
      { type: "image", asset: "sidani-concept2", alt: "Concept 2: low-fidelity gallery plans", span: "full" },
      {
        type: "text",
        body: [
          "In the end, he didn't go with either concept. It taught me to be really specific about what I want from a client brief before I start designing.",
        ],
      },
    ],
  },
  {
    slug: "cemex",
    title: "Cemex",
    type: "PDF redesign · Booth",
    client: "Cemex",
    category: "Jabrni",
    year: "2026",
    when: "Apr – Aug 2026",
    start: "2026-04",
    role: ["Service manifesto redesign", "Exhibition booth", "Campaign visual"],
    tools: ["figma", "illustrator"],
    color: "#0000b3",
    ink: "#ecedd8",
    cover: { asset: "s23-main" },
    featured: true,
    stats: [{ value: "5", label: "repeat projects for Cemex" }],
    blocks: [
      {
        type: "compare",
        before: {
          asset: "s21-l1",
          alt: "Original Cemex document",
          text: "The original Cemex document felt scattered: text out of alignment, tables that didn't hold together.",
        },
        after: {
          asset: "s21-r1",
          alt: "Redesigned Cemex service manifesto",
          text: "I rebuilt it from the ground up, working closely against Cemex's strict brand guidelines through several rounds of revisions to get every detail right. The result is clean, properly aligned, and visually cohesive, with icon-driven flows for ordering and billing, real UAE project photography like the One&Only Zabeel build, and scale callouts on project volumes in m³. I also designed matching signage as part of the same engagement.",
        },
      },
      { type: "image", asset: "s21-r2", alt: "Our commitment to excellence spread", span: "third" },
      { type: "image", asset: "s21-r4", alt: "Quality guarantee spread", span: "third" },
      { type: "image", asset: "s21-r5", alt: "Cemex in UAE spread", span: "third" },
      { type: "text", body: ["Also produced an irregular-format exhibition booth and the Falcon Cement campaign visual. One of five repeat engagements for Cemex."] },
      { type: "image", asset: "s23-main", alt: "Booth graphic: Enabling you to build sustainably", span: "twoThirds" },
      { type: "image", asset: "s23-photo", alt: "The team at the finished booth", span: "third" },
    ],
  },
  {
    slug: "sandspire-website",
    title: "Sandspire Website",
    type: "Website · Not used",
    client: "Sandspire · design, not used",
    category: "Jabrni",
    year: "2026",
    when: "Apr – Jun 2026",
    start: "2026-04",
    role: ["Web design"],
    tools: ["figma"],
    color: "#f9630f",
    ink: "#0d0d0d",
    cover: { asset: "sandspire-mock-hero" },
    blocks: [
      { type: "image", asset: "sandspire-mock-columns", alt: "Homepage, work page and project pages", span: "full" },
      { type: "image", asset: "sandspire-mock-services", alt: "What we do: the services bento", span: "half" },
      { type: "image", asset: "sandspire-mock-projects", alt: "Crafting legacy: featured projects", span: "half" },
      { type: "image", asset: "sandspire-mock-laptop", alt: "The work page: projects that convert", span: "full" },
      { type: "text", body: ["An earlier version of the Sandspire website, before it was redesigned."] },
      { type: "image", asset: "s28-hero", alt: "Earlier version: homepage and work page", span: "third" },
      { type: "image", asset: "s28-long-a", alt: "Earlier version: selected work page, desktop", span: "twoThirds" },
    ],
  },
  {
    slug: "la-torta",
    title: "La Torta",
    type: "Website · Not used",
    client: "La Torta by Zein Fayek · design, not used",
    category: "Jabrni",
    year: "2026",
    when: "May – Jun 2026",
    start: "2026-05",
    role: ["Web design"],
    tools: ["figma"],
    color: "#f2cdd6",
    ink: "#4a2a30",
    cover: { asset: "latorta-mock-devices" },
    blocks: [
      {
        type: "text",
        body: [
          "A website for La Torta, Zein Fayek's cake studio. The plan from my wireframe: a hero that looks like a packaging box, the seasonal collection, best sellers, a custom cake game, an about section with a full-page picture and where to find us, with the reviews as part of the story.",
        ],
      },
      { type: "image", asset: "latorta-mock-story", alt: "From Damascus to Dubai: the story section", span: "full" },
      { type: "image", asset: "latorta-mock-phones", alt: "The homepage on mobile", span: "full" },
      { type: "image", asset: "latorta-wireframe", alt: "Wireframe with notes", span: "third" },
      { type: "image", asset: "latorta-heroes", alt: "Earlier version: four options for the packaging-box hero", span: "twoThirds" },
      { type: "image", asset: "latorta-mock-laptop", alt: "Earlier version: seasonal collection and best sellers", span: "half" },
      { type: "image", asset: "latorta-variations", alt: "Earlier version: three variations of the collection section", span: "half" },
    ],
  },
  {
    slug: "ai-concept-renders",
    title: "AI Concept Renders",
    type: "AI renders",
    client: "In Design Interiors · wasl",
    category: "Jabrni",
    year: "2026",
    when: "May 2026",
    start: "2026-05",
    role: ["AI imagery"],
    tools: ["photoshop", "gemini"],
    color: "#c7a78c",
    ink: "#1e1e1e",
    cover: { asset: "s27-new" },
    blocks: [
      {
        type: "compare",
        before: { asset: "s27-old", alt: "Original office photos" },
        after: { asset: "s27-new", alt: "AI concept renders" },
      },
    ],
  },
  {
    slug: "amana-homes-campaigns",
    title: "Amana Homes",
    type: "Social media · Ads",
    client: "Amana Homes Real Estate",
    category: "Amana Homes",
    year: "2025–2026",
    role: ["Creative Marketing Intern", "Social media", "Meta ads", "Print"],
    tools: ["figma", "photoshop", "gemini"],
    color: "#f1e8d6",
    ink: "#1e1e1e",
    cover: { asset: "s29-main" },
    links: [{ label: "instagram.com/amanahomes_realestate", href: "https://www.instagram.com/amanahomes_realestate/" }],
    featured: true,
    stats: [{ value: "600+", label: "LinkedIn followers, grown from 0" }, { value: "10+", label: "bilingual campaigns" }],
    blocks: [
      {
        type: "text",
        body: [
          "Owned brand, content and growth for a boutique Dubai real estate brokerage. Grew LinkedIn from 0 to 600+ and Instagram from 20 to 200+ with a consistent content calendar, ran paid Meta campaigns and creative for 10+ campaigns across Instagram, LinkedIn, TikTok and WhatsApp, and designed luxury property branding, bilingual advertising, brochures and sales collateral.",
        ],
      },
      { type: "image", asset: "s26-top", alt: "JVC off-plan investment carousel", span: "full" },
      { type: "image", asset: "s26-bottom", alt: "Live in sync with nature carousel", span: "full" },
      { type: "image", asset: "s29-main", alt: "Property ads, flyers and brochure pages", span: "full" },
      {
        type: "text",
        body: [
          "An agent's WhatsApp message, a price and a single phone photo, isn't something you can send to a prospective tenant. I extended the shot for a stronger composition and built it into a branded flyer with pricing, agent contact, and a photo gallery, ready to go out immediately.",
        ],
      },
      { type: "image", asset: "s35-whatsapp", alt: "The agent's WhatsApp message and phone photo", span: "half", bg: "#e8dcc4", pad: true },
      { type: "image", asset: "s35-flyer", alt: "Branded flyer", span: "half", bg: "#e8dcc4", pad: true },
      {
        type: "text",
        body: [
          "Binghatti's villa community pre-launch called for a 'mysterious animals in nature' theme. I built a moody, nature-led poster for their 'Live In Sync With Nature' campaign to match that direction.",
        ],
      },
      { type: "image", asset: "s35-poster", alt: "Binghatti Live In Sync With Nature poster", span: "half", bg: "#1d2a1c", pad: true },
    ],
  },
  {
    slug: "quotify",
    title: "Quotify",
    type: "Website · Brand · UI/UX",
    client: "Quotify (co-founder)",
    category: "Quotify",
    year: "2025–2026",
    when: "Sep 2025 – May 2026",
    start: "2025-09",
    role: ["Website", "Brand identity", "UI/UX", "Marketing assets", "IEEE paper co-author"],
    tools: ["figma"],
    color: "#3883de",
    ink: "#ffffff",
    cover: { asset: "q-mock-devices" },
    siteUrl: "quotifyx.app",
    links: [
      { label: "quotifyx.app", href: "https://quotifyx.app" },
      { label: "IEEE paper", href: "https://doi.org/10.1109/SRC70627.2026.11550518" },
      { label: "Figma file", href: "https://www.figma.com/design/KIcdq0vEgaxPtfCzZyFrgf/Quotify?node-id=72-54&t=L7yFbnEJP4vwKRka-1" },
    ],
    featured: true,
    blocks: [
      {
        type: "text",
        body: [
          "Quotify is an AI-powered platform I co-founded, and my role was owning the design and creative side end to end. That meant the brand identity, all the UI/UX and front-end work for the product itself, and any physical creative we needed along the way, merch, poster printing, whatever came up.",
          "Treating design as core to the product rather than an afterthought meant the brand stayed consistent whether someone was using the product or reading up something we'd printed for the final presentation.",
        ],
      },
      { type: "image", asset: "q-web-pricing", alt: "Pricing page", span: "full" },
      { type: "image", asset: "s31-a", alt: "Dashboard", span: "half" },
      { type: "image", asset: "s31-b", alt: "Clients table", span: "half" },
      { type: "image", asset: "s31-imac", alt: "Login screen on an iMac", span: "half", bg: "#5cb4f3", pad: true },
      { type: "image", asset: "s15-main", alt: "Research poster", span: "half", bg: "#5cb4f3", pad: true },
      { type: "image", asset: "s32-main", alt: "Brand sheet: type, logos, colours and tone", span: "full" },
      { type: "image", asset: "s32-a", alt: "T-shirt merch", span: "half" },
      { type: "image", asset: "s32-b", alt: "The team in branded t-shirts", span: "half" },
      { type: "image", asset: "q-team", alt: "The Quotify team on stage at the University of Wollongong in Dubai, holding certificates", span: "full" },
      { type: "image", asset: "s09-main", alt: "Instagram campaign posts", span: "full", bg: "#56adf0", pad: true },
    ],
  },
  {
    slug: "tremo",
    title: "Tremo",
    type: "Mobile app · Research",
    client: "ISDIA 2026 · \u201cMobile Spiralometry Application Integrating Gamification and Accessibility for Parkinson's Symptom Tracking\u201d",
    category: "Personal & Uni",
    year: "2026",
    role: ["Product design", "Research paper"],
    tools: ["figma"],
    color: "#20837c",
    ink: "#ffffff",
    cover: { asset: "s34-app" },
    blocks: [
      {
        type: "text",
        body: [
          "I designed and built Tremo, a mobile app that turns a known clinical hand-tremor test into something people with Parkinson's can actually use on their own.",
          "It's built accessibility-first, with a simple interface for people with reduced dexterity, gamification to keep the test from feeling like a chore, and voice input so typing isn't a barrier. It tracks tremor severity over time, and became a research paper I co-authored and presented at ISDIA 2026.",
        ],
      },
      { type: "image", asset: "s34-app", alt: "App screens: spiral test, results and profile", span: "full" },
      { type: "image", asset: "s34-cert", alt: "ISDIA 2026 certificate of appreciation", span: "half" },
    ],
  },
  {
    slug: "interiorly-vr",
    title: "Interiorly",
    type: "VR UI",
    client: "University project",
    category: "Personal & Uni",
    year: "2025",
    role: ["VR UI design"],
    tools: ["figma"],
    color: "#deba38",
    ink: "#1e1e1e",
    cover: { asset: "s30-b" },
    links: [{ label: "FigJam board", href: "https://www.figma.com/board/zYPDKy1Hj6fSRqhZvLXwuX/388-Project?node-id=0-1&t=lZCwJQ9BnPQPcNei-1" }],
    blocks: [
      { type: "image", asset: "s30-a", alt: "Sketches and user flow", span: "full" },
      { type: "image", asset: "s30-b", alt: "Welcome tutorial prompt", span: "third" },
      { type: "image", asset: "s30-c", alt: "Furniture placement", span: "third" },
      { type: "image", asset: "s30-d", alt: "Movement tutorial panel", span: "third" },
    ],
  },
  {
    slug: "uowd-clubs",
    title: "UOWD Clubs",
    type: "Posters · Social media",
    client: "UOWD Gaming Club · Women in STEM Society",
    category: "Personal & Uni",
    year: "2023–2025",
    role: ["Posters", "Social media", "Signage"],
    tools: ["canva"],
    color: "#deba38",
    ink: "#1e1e1e",
    cover: { asset: "s13-grid" },
    links: [{ label: "instagram.com/gamingclubuowd", href: "https://www.instagram.com/gamingclubuowd/" }],
    stats: [{ value: "20+", label: "university events branded" }],
    blocks: [
      {
        type: "text",
        body: [
          "Designing for these two clubs is where my graphic design journey started.",
          "For the Gaming Club, I kept one consistent brand identity across Instagram, then broke from it for event posters and signage, going flashy with game character art and bold effects built to grab attention.",
          "For Women in STEM Society, I went softer: beige and pink tones inspired by the books we featured in our weekly recommendations, which shaped the club's editorial feel overall.",
          "These aren't my strongest pieces today, but I keep them in my portfolio to show where the work began and how far it's come.",
        ],
      },
      { type: "image", asset: "s13-grid", alt: "Gaming Club and Women in STEM posters", span: "full", bg: "#3883de", pad: true },
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const categoryColor = (c: Category) => CATEGORIES.find((x) => x.name === c)?.color ?? "#ecedd8";

export const CONTACT_EMAIL = "alisabakhareva2902@gmail.com";
/** Where every "Let's talk" button goes. */
export const BOOKING_URL = "https://calendly.com/alisabakhareva2902/30min";
export const LINKEDIN_URL = "https://www.linkedin.com/in/alisa-bakhareva/";
