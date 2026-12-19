"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ASSETS } from "@/lib/assets";
import { getProject } from "@/lib/projects";

/**
 * A list of project names. On computers, hovering a row shows that project's
 * cover floating next to the cursor (to its right, so the name stays readable); it glides after the mouse (lerp), tilts
 * with the movement and cross-fades between projects. On phones, each row
 * shows its picture inline instead. Used on the developer page (/dev).
 */
/** Brand colours the names light up in, one per row. */
const HOVER = ["#7cb9e4", "#e173ae", "#f3c11b", "#e77f23", "#8fc46a", "#b49cf2"];

export function ProjectShowcase({ slugs }: { slugs: string[] }) {
  const projects = slugs.map(getProject).filter((p) => p !== undefined);
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0, tilt: 0 });

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = pos.current;
      const t = target.current;
      const dx = t.x - p.x;
      p.x += dx * 0.12;
      p.y += (t.y - p.y) * 0.12;
      // Tilt toward the direction of travel, settling back to straight
      p.tilt += (Math.max(-12, Math.min(12, dx * 0.08)) - p.tilt) * 0.15;
      if (box.current) box.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(40px, -50%) rotate(${p.tilt}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const r = wrap.current!.getBoundingClientRect();
    target.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onEnter = (e: React.MouseEvent, i: number) => {
    // First hover: jump the picture to the cursor instead of flying in from the corner
    if (active === null) {
      const r = wrap.current!.getBoundingClientRect();
      pos.current.x = target.current.x = e.clientX - r.left;
      pos.current.y = target.current.y = e.clientY - r.top;
    }
    setActive(i);
  };

  return (
    <div ref={wrap} className="relative" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
      <ul className="border-t border-cream/15">
        {projects.map((p, i) => {
          const a = ASSETS[p.cover.card ?? p.cover.asset];
          const dim = active !== null && active !== i;
          return (
            <li key={p.slug} className="border-b border-cream/15">
              <Link
                href={`/work/${p.slug}`}
                onMouseEnter={(e) => onEnter(e, i)}
                className={`group flex flex-col gap-4 py-6 transition-opacity duration-300 sm:py-8 lg:flex-row lg:items-baseline lg:justify-between ${dim ? "lg:opacity-30" : ""}`}
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-display text-xl text-cream/40">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] text-cream transition-[color,transform] duration-500 ease-out group-hover:translate-x-3"
                    style={active === i ? { color: HOVER[i % HOVER.length] } : undefined}
                  >
                    {p.title}
                  </span>
                </div>
                <span className="text-base text-cream/60 lg:text-right">
                  {p.type} · {p.year}
                </span>
                {/* Phones and tablets: the picture sits in the row */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:hidden" style={{ background: p.color }}>
                  <Image src={a.src} alt="" fill sizes="100vw" className={p.cover.card ? "object-contain" : "object-cover"} />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Computers: the floating preview that follows the cursor */}
      <div
        ref={box}
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[4/3] w-[min(30rem,36vw)] overflow-hidden rounded-[22px] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] transition-[opacity,scale] duration-300 ease-out lg:block ${active === null ? "scale-75 opacity-0" : "scale-100 opacity-100"}`}
      >
        {projects.map((p, i) => {
          const a = ASSETS[p.cover.card ?? p.cover.asset];
          return (
            <div
              key={p.slug}
              className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out ${active === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
              style={{ background: p.color }}
            >
              <Image src={a.src} alt="" fill sizes="36vw" className={p.cover.card ? "object-contain" : "object-cover"} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
