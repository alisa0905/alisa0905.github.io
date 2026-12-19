import type { AssetName } from "@/lib/assets";
import { CLOUD_CASTLE_QUOTE, GOOD_BUGGIES_QUOTE } from "@/lib/projects";

/**
 * Everything on the developer page (/dev). Edit the text here.
 * Each build can have a picture (from lib/assets.ts), a few short facts and links.
 */

export type DevBuild = {
  name: string;
  kind: string;
  body: string;
  facts: string[];
  links: { label: string; href: string }[];
  image?: { asset: AssetName; alt: string };
  /** A short quote from the client, shown under the write-up. */
  quote?: { text: string; by: string };
  accent: string;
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
      body: "A catalogue site for a UAE golf cart business, running on Cloudflare Pages in English, Russian and Arabic with full right-to-left support. Every cart has a WhatsApp link. The owner isn't technical, so I built him an admin page he runs from his phone, and later turned the whole build into a Claude agent skill.",
      facts: ["3 languages + RTL", "Supabase · Cloudflare"],
      quote: GOOD_BUGGIES_QUOTE,
      links: [{ label: "Visit the site", href: "https://alexey-golf-carts.pages.dev/" }],
      image: { asset: "cover-good-buggies", alt: "Good Buggies catalogue site on desktop and phone" },
      accent: "#7fbf6a",
    },
    {
      name: "Quotify",
      kind: "AI call-to-quote platform",
      body: "Quotify turns sales calls into quotations. I built the Next.js front end and mapped out the AI pipeline. I also co-authored the IEEE paper on it.",
      facts: ["Next.js", "Speech-to-text + LLM", "IEEE SRC 2026"],
      links: [
        { label: "quotifyx.app", href: "https://quotifyx.app" },
        { label: "IEEE paper", href: "https://doi.org/10.1109/SRC70627.2026.11550518" },
      ],
      image: { asset: "q-mock-devices", alt: "Quotify on laptop and phone" },
      accent: "#7cb9e4",
    },
    {
      name: "Cloud Castle",
      kind: "Custom storefront",
      body: "I rebuilt a fashion brand's stock Shopify template into a custom Astro front end on Shopify, with every page and component made from scratch and accessibility planned from day one.",
      facts: ["Astro + Shopify", "Every page custom", "Live"],
      quote: CLOUD_CASTLE_QUOTE,
      links: [{ label: "cloudcastle.co", href: "https://cloudcastle.co" }],
      image: { asset: "cc-mock-devices", alt: "Cloud Castle storefront on laptop and phone" },
      accent: "#b49cf2",
    },
  ] satisfies DevBuild[],

  /** "More of my work": these case studies, in this order (slugs from lib/projects.ts). */
  more: ["shams-tv", "jabrni-brand-identity", "sidani-art", "cemex", "sandspire-website", "la-torta"],

  /** Tagline marquee under the opening. */
  marquee: ["Web apps", "Claude agents", "Storefronts", "Automations", "Brand identity", "Next.js", "Astro", "Supabase", "Live on its own domain"],

  automations: [
    {
      title: "Morning briefing agent",
      body: "A scheduled agent researches the news every morning and delivers my briefing as an animated map.",
    },
    {
      title: "Word to PDF pipeline",
      body: "A Node.js pipeline that converts .docx files into clean, consistent PDFs.",
    },
    {
      title: "Custom Claude skills",
      body: "Skills for jobs I repeat often, like brand research reports and catalogue websites, so each one starts from what worked last time.",
    },
    {
      title: "Debugging a live site",
      body: "Fixed a React 19 hydration mismatch and iOS scroll bugs on SIDANI.ART, a Next.js site.",
    },
  ],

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
