"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ASSETS } from "@/lib/assets";
import { getProject } from "@/lib/projects";

/**
 * "Other web projects" on the developer page (/dev), modelled on the 21st.dev
 * Project Showcase component Alisa picked: a plain list (name, one-line
 * description, year).
 * - Computers: hovering a row lifts it onto a soft panel, underlines the name
 *   with an arrow, and a picture of the project floats after the cursor,
 *   easing behind it (lerp).
 * - Phones (no hover): each row has a small thumbnail, and the row passing
 *   through the middle of the screen lights up the same way as a hover.
 */
export function ProjectShowcase({ items }: { items: { slug: string; line: string }[] }) {
  const rows = items
    .map((it) => ({ ...it, p: getProject(it.slug) }))
    .filter((r): r is typeof r & { p: NonNullable<typeof r.p> } => r.p !== undefined);
  const [active, setActive] = useState<number | null>(null);
  const [inView, setInView] = useState<number | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  // Computers: the floating picture eases after the cursor
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = pos.current;
      p.x += (target.current.x - p.x) * 0.1;
      p.y += (target.current.y - p.y) * 0.1;
      if (box.current) box.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Phones: light up the row in the middle band of the screen
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const els = wrap.current?.querySelectorAll<HTMLElement>("[data-row]") ?? [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setInView(Number((e.target as HTMLElement).dataset.row));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The picture sits up and to the right of the cursor, like the original
  const toTarget = (e: React.MouseEvent) => {
    const r = wrap.current!.getBoundingClientRect();
    return { x: e.clientX - r.left + 24, y: e.clientY - r.top - 180 };
  };

  const lit = active ?? inView;

  return (
    <div
      ref={wrap}
      className="relative"
      onMouseMove={(e) => (target.current = toTarget(e))}
      onMouseLeave={() => setActive(null)}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-cream/55">Other web projects</p>

      <ul className="mt-8 border-t border-cream/10 sm:mt-10">
        {rows.map(({ p, line }, i) => {
          const a = ASSETS[p.cover.card ?? p.cover.asset];
          const on = lit === i;
          return (
            <li key={p.slug} className="border-b border-cream/10">
              <Link
                href={`/work/${p.slug}`}
                data-row={i}
                onMouseEnter={(e) => {
                  // First hover: start at the cursor instead of flying in from the corner
                  if (active === null) pos.current = target.current = toTarget(e);
                  setActive(i);
                }}
                className={`-mx-3 flex items-center gap-4 rounded-2xl px-3 py-5 transition-colors duration-300 sm:-mx-5 sm:items-start sm:gap-6 sm:px-5 sm:py-8 ${on ? "bg-cream/[0.06]" : ""}`}
              >
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-center gap-2.5 text-xl font-semibold text-cream sm:gap-3 sm:text-[1.75rem]">
                    <span
                      className={`bg-gradient-to-r from-cream to-cream bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out ${on ? "bg-[length:100%_2px]" : "bg-[length:0%_2px]"}`}
                    >
                      {p.title}
                    </span>
                    <span
                      aria-hidden
                      className={`text-lg text-cream/70 transition-all duration-300 sm:text-xl ${on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`}
                    >
                      ↗
                    </span>
                  </h3>
                  <p className="mt-1.5 text-base text-cream/60 sm:mt-2 sm:text-xl">{line}</p>
                </div>
                <span className="hidden shrink-0 pt-1 font-mono text-base text-cream/50 sm:block">{p.year}</span>
                {/* Phones: a small thumbnail instead of the floating picture */}
                <div
                  className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg transition-transform duration-500 sm:hidden ${on ? "scale-105" : ""}`}
                  style={{ background: p.color }}
                >
                  <Image src={a.src} alt="" fill sizes="80px" className={p.cover.card ? "object-contain" : "object-cover"} />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Computers: the floating picture */}
      <div ref={box} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block">
        <div
          className={`relative aspect-[14/9] w-[22rem] overflow-hidden rounded-2xl shadow-[0_25px_60px_-15px_rgb(0_0_0/0.6)] transition-[opacity,scale] duration-300 ease-out ${active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"}`}
        >
          {rows.map(({ p }, i) => {
            const a = ASSETS[p.cover.card ?? p.cover.asset];
            return (
              <div
                key={p.slug}
                className={`absolute inset-0 transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
                style={{ background: p.color }}
              >
                <Image src={a.src} alt="" fill sizes="22rem" className={p.cover.card ? "object-contain" : "object-cover"} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
