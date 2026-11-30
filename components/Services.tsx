"use client";

import Link from "next/link";
import { useState } from "react";
import { Flower } from "./Flower";
import { getProject } from "@/lib/projects";

/*
 * "What I do": a list of services where each row opens to show a short
 * description and links to projects. Idea borrowed from mojo.global.
 * To change the services, edit this list.
 */
const SERVICES = [
  {
    name: "Brand identity",
    color: "#e173ae",
    text: "Names, logos, colours and type, plus the rules that keep them consistent on screen and in print.",
    work: ["jabrni-brand-identity", "theorem-partners", "nexus-solutions-assessment"],
  },
  {
    name: "Websites",
    color: "#7cb9e4",
    text: "Designed in Figma and built for real, from Shopify storefronts to custom sites I build with Claude Code.",
    work: ["cloud-castle", "good-buggies", "sandspire-website"],
  },
  {
    name: "Apps & UI/UX",
    color: "#e77f23",
    text: "Apps and dashboards people understand on the first try, from research to a tested prototype.",
    work: ["quotify", "tremo", "interiorly-vr"],
  },
  {
    name: "Social media & ads",
    color: "#f3c11b",
    text: "Feeds, campaigns and paid ads that keep a brand recognisable, post after post.",
    work: ["b1-properties-social-system", "amana-homes-campaigns", "furchild-assessment"],
  },
  {
    name: "Print",
    color: "#518c2d",
    text: "Company profiles, brochures, business cards and in-store pieces, set up properly for the printer.",
    work: ["b1-company-profile", "marco-oro", "cemex"],
  },
];

export function Services() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="mt-12 border-t-2 border-ink">
      {SERVICES.map((s, i) => {
        const isOpen = open === i;
        const panel = `service-${i}`;
        return (
          <li key={s.name} className="border-b-2 border-ink">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-6"
              >
                <Flower
                  color={s.color}
                  filled
                  spin={false}
                  className={`size-8 shrink-0 transition-transform duration-500 sm:size-10 ${isOpen ? "rotate-90 scale-110" : "group-hover:rotate-45"}`}
                />
                <span className="flex-1 font-display text-[clamp(1.9rem,4.5vw,3.5rem)] font-black leading-none">{s.name}</span>
                <span
                  aria-hidden
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-ink text-3xl leading-none transition-all duration-300 ${
                    isOpen ? "rotate-45 bg-ink text-cream" : "group-hover:bg-ink group-hover:text-cream"
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panel}
              role="region"
              aria-label={s.name}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className="grid gap-5 pb-8 pl-12 sm:pl-16 lg:grid-cols-2 lg:gap-12">
                  <p className="max-w-xl text-lg leading-relaxed text-ink/80">{s.text}</p>
                  <div className="flex flex-wrap content-start gap-2">
                    {s.work.map((slug) => {
                      const p = getProject(slug);
                      if (!p) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/work/${slug}`}
                          className="rounded-full px-4 py-2 text-[15px] font-semibold transition-transform hover:-rotate-2 hover:scale-105"
                          style={{ backgroundColor: p.color, color: p.ink }}
                        >
                          {p.title} →
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
