import type { AssetName } from "@/lib/assets";
import { CLOUD_CASTLE_QUOTE, GOOD_BUGGIES_QUOTE } from "@/lib/projects";

/**
 * Everything on the developer page (/dev). Edit the text here.
 * Each build can have a video or picture, a client quote, a few short facts and links.
 */

export type DevBuild = {
  name: string;
  kind: string;
  body: string;
  facts: string[];
  links: { label: string; href: string }[];
  image?: { asset: AssetName; alt: string };
  /** A short screen recording in public/dev/ (plays on a loop; the image shows while it loads). */
  video?: string;
  /** A short quote from the client, shown under the write-up. */
  quote?: { text: string; by: string };
  accent: string;
  /** Background of this build's band: a deep shade of the project colour. */
  tint: string;
};

export const DEV = {
  /** The big headline, one line per item. */
  hero: ["Smarter", "workflows,", "sharper", "brands."],
  subline:
    "I'm Alisa, a Computer Science grad in Dubai. I build web apps, storefronts and Claude-powered automations, and I set them up so non-technical teams can run them on their own.",

  about: [
    "I studied Computer Science at UOWD and graduated with Distinction. I started out as a designer, so I care about how things look as much as how they work.",
    "Most of my time now goes into building: Next.js and Astro front ends, Supabase back ends, and Claude agents that take repeat work off people's plates. Along the way I co-authored two published research papers.",
  ],

  builds: [
    {
      name: "Good Buggies",
      kind: "Catalogue web app",
      body: "A three-language catalogue site for a golf cart business, with an admin page the owner runs from his phone.",
      facts: ["3 languages + RTL", "Supabase · Cloudflare"],
      quote: GOOD_BUGGIES_QUOTE,
      links: [{ label: "Visit the site", href: "https://alexey-golf-carts.pages.dev/" }],
      video: "/dev/good-buggies.mp4",
      image: { asset: "cover-good-buggies", alt: "Good Buggies catalogue site on desktop and phone" },
      accent: "#7fbf6a",
      tint: "#15261a",
    },
    {
      name: "Cloud Castle",
      kind: "Custom storefront",
      body: "A fashion brand's stock Shopify template, rebuilt as a custom storefront with every page made from scratch.",
      facts: ["Astro + Shopify", "Live"],
      quote: CLOUD_CASTLE_QUOTE,
      links: [{ label: "cloudcastle.co", href: "https://cloudcastle.co" }],
      video: "/dev/cloud-castle.mp4",
      image: { asset: "cc-mock-devices", alt: "Cloud Castle storefront on laptop and phone" },
      accent: "#b49cf2",
      tint: "#211838",
    },
    {
      name: "Quotify",
      kind: "AI call-to-quote platform",
      body: "Turns sales calls into quotations. I built the Next.js front end and co-authored the IEEE paper on it.",
      facts: ["Next.js", "IEEE SRC 2026"],
      links: [
        { label: "quotifyx.app", href: "https://quotifyx.app" },
        { label: "IEEE paper", href: "https://doi.org/10.1109/SRC70627.2026.11550518" },
      ],
      video: "/dev/quotify.mp4",
      image: { asset: "q-mock-devices", alt: "Quotify on laptop and phone" },
      accent: "#7cb9e4",
      tint: "#0f1d36",
    },
  ] satisfies DevBuild[],

  /** "Other web projects": these case studies, in this order (slugs from lib/projects.ts), each with one short line. */
  more: [
    { slug: "shams-tv", line: "Website redesign for an Arabic news channel." },
    { slug: "sidani-art", line: "Portfolio site concept for a multimedia artist." },
    { slug: "sandspire-website", line: "Website for a creative agency." },
    { slug: "la-torta", line: "Website for a cake studio." },
  ],

  /** Tagline marquee under the opening. */
  marquee: ["Web apps", "Claude agents", "Storefronts", "Automations", "Brand identity", "Next.js", "Astro", "Supabase", "Live on its own domain"],


  papers: [
    {
      venue: "IEEE · SRC 2026",
      title: "Quotify, an AI-powered call-to-quotation platform",
      href: "https://doi.org/10.1109/SRC70627.2026.11550518",
    },
    {
      venue: "ISDIA 2026",
      title: "Mobile Spiralometry Application Integrating Gamification and Accessibility for Parkinson's Symptom Tracking",
    },
  ] as { venue: string; title: string; href?: string }[],

  stack: [
    { group: "AI", items: ["Claude", "Claude Code", "Custom agent skills", "Scheduled agents", "LLM APIs", "Whisper"] },
    { group: "Dev", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Astro", "Node.js", "REST APIs", "Supabase", "Shopify"] },
    { group: "Infra", items: ["Cloudflare Pages", "Deployments", "Custom domains", "DNS"] },
  ],

  closing: "If your team does the same task by hand every week, I'd love to hear about it.",
};
