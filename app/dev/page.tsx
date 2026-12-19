import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Art } from "@/components/Art";
import { BouncingFlowers } from "@/components/BouncingFlowers";
import { Flower } from "@/components/Flower";
import { Marquee } from "@/components/Marquee";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ProximityHeadline } from "@/components/ProximityHeadline";
import { Reveal } from "@/components/Reveal";
import { ASSETS } from "@/lib/assets";
import { DEV, type DevBuild } from "@/lib/dev";
import { BOOKING_URL } from "@/lib/projects";

/*
 * The developer landing page (/dev). Dark, with its own top bar (the design site's
 * menu is hidden here, components/SiteChrome.tsx) but the same flower opening
 * and green flower footer as the rest of the site.
 * All the text lives in lib/dev.ts.
 */

export const metadata: Metadata = {
  title: { absolute: "Alisa Bakhareva · Developer" },
  description: DEV.subline,
  openGraph: { title: "Alisa Bakhareva · Developer", description: DEV.subline },
};

/** Flowers along the bottom of About: position across the screen (%), nudge up/down (px), size and turn. */
const GARLAND = [
  { x: 3, y: 6, size: "clamp(3rem,7vw,6rem)", color: "#e173ae", turn: 10 },
  { x: 11, y: -10, size: "clamp(2rem,4vw,3.5rem)", color: "#f3c11b", turn: -20 },
  { x: 19, y: 10, size: "clamp(2.5rem,5.5vw,5rem)", color: "#3883de", turn: 30 },
  { x: 28, y: -6, size: "clamp(2rem,3.5vw,3rem)", color: "#ecedd8", turn: 5 },
  { x: 36, y: 8, size: "clamp(3rem,6.5vw,5.5rem)", color: "#518c2d", turn: -15 },
  { x: 46, y: -12, size: "clamp(2rem,4vw,3.5rem)", color: "#e77f23", turn: 25 },
  { x: 55, y: 6, size: "clamp(2.75rem,6vw,5rem)", color: "#b83244", turn: -5 },
  { x: 64, y: -8, size: "clamp(2rem,3.5vw,3rem)", color: "#f3c11b", turn: 40 },
  { x: 72, y: 10, size: "clamp(3rem,7vw,6rem)", color: "#e173ae", turn: -25 },
  { x: 81, y: -10, size: "clamp(2rem,4vw,3.5rem)", color: "#ecedd8", turn: 15 },
  { x: 89, y: 8, size: "clamp(2.5rem,5.5vw,5rem)", color: "#3883de", turn: -10 },
  { x: 97, y: -4, size: "clamp(2rem,4vw,3.5rem)", color: "#518c2d", turn: 20 },
];

/** Section titles, in the brand font (Londrina Solid Light). */
function Title({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-display font-light text-[clamp(2.5rem,5vw,4rem)] leading-none ${className}`}>{children}</h2>;
}

function Arrow() {
  return <span aria-hidden>↗</span>;
}

function Build({ b }: { b: DevBuild }) {
  const asset = b.image ? ASSETS[b.image.asset] : null;
  const poster = b.video ? b.video.replace(/\.mp4$/, ".webp") : asset?.src;
  return (
    <article className="border-t border-cream/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h3 className="font-display text-6xl leading-none text-cream sm:text-7xl">{b.name}</h3>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/70">{b.body}</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
            {b.facts.map((f) => (
              <li key={f} className="rounded-full border px-3 py-1" style={{ borderColor: `${b.accent}66`, color: b.accent }}>
                {f}
              </li>
            ))}
          </ul>
          {b.links.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-3">
              {b.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    i === 0
                      ? "rounded-full px-5 py-2.5 text-sm font-bold text-night transition-opacity hover:opacity-85"
                      : "rounded-full border border-cream/25 px-5 py-2.5 text-sm font-bold text-cream transition-colors hover:border-cream"
                  }
                  style={i === 0 ? { background: b.accent } : undefined}
                >
                  {l.label} <Arrow />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* A screen recording of the live site in a coloured frame (the still shows while it loads) */}
        <div className="rounded-[26px] p-3 sm:p-4 lg:col-span-7" style={{ background: b.accent }}>
          <div className="relative aspect-[1280/800] overflow-hidden rounded-[16px] bg-night">
            {b.video ? (
              <video
                src={b.video}
                poster={poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={b.image?.alt ?? `${b.name} website`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              asset && <Image src={asset.src} alt={b.image?.alt ?? ""} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            )}
          </div>
        </div>
      </div>

      {/* The client's words get the spotlight */}
      {b.quote && (
        <figure className="relative mt-14 lg:mt-16 lg:pl-24">
          <span aria-hidden className="block font-display text-[7rem] leading-[0.5] lg:absolute lg:left-0 lg:top-4" style={{ color: b.accent }}>
            &ldquo;
          </span>
          <blockquote className="mt-2 max-w-4xl font-display text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.08] text-cream lg:mt-0">
            {b.quote.text}
          </blockquote>
          <figcaption className="mt-6 text-base font-semibold text-cream/60">— {b.quote.by}</figcaption>
        </figure>
      )}
      </div>
    </article>
  );
}

export default function DevPage() {
  return (
    <div className="min-h-screen bg-night text-cream selection:bg-sun selection:text-night">
      {/* ---------------- Hero: the home page's flower opening, on dark ---------------- */}
      <Reveal
        className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-cream lg:h-[100svh] lg:min-h-[640px]"
        data-hero-ink="light"
        threshold={0}
      >
        {/* On computers the pink blob and flower area are 20% bigger than on the home page, to balance the longer headline */}
        <Art name="whoami" hideTitle hideFlowers className="-z-10 origin-bottom-right lg:scale-[1.2]" />
        <BouncingFlowers className="absolute inset-0 h-full w-full" grow={1.2} small={0.6} />

        {/* Top bar */}
        <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-6 sm:px-8">
          <Link href="/" className="flex items-center gap-2 font-display text-2xl">
            Alisa Bakhareva
            <span className="rounded-md bg-cream/10 px-2 py-0.5 font-sans text-xs font-bold uppercase tracking-wider text-cream/70">dev</span>
          </Link>
          <nav className="flex items-center gap-2 text-sm font-semibold sm:gap-4">
            <Link href="/" className="hidden px-2 py-2 text-cream/70 transition-colors hover:text-cream sm:block">
              Design work <Arrow />
            </Link>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="rounded-full bg-sun px-4 py-2 text-night transition-opacity hover:opacity-85">
              Book a call
            </a>
          </nav>
        </header>

        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pb-16 pt-4 sm:px-8 sm:pt-10 lg:justify-center lg:pb-[16vh] lg:pt-0">
          <ProximityHeadline
            lines={DEV.hero}
            className="font-display text-[clamp(3.5rem,19vw,8rem)] leading-[0.86] tracking-[0.03em] sm:text-[clamp(5rem,15vw,9rem)] lg:text-[min(10vw,14svh)]"
          />
          <div className="rv-text pointer-events-auto mt-10 flex flex-wrap gap-3" style={{ "--d": 750 } as React.CSSProperties}>
            <a
              href="#builds"
              className="group rounded-full bg-cream px-7 py-4 text-lg font-bold text-ink shadow-[0_6px_0_#000] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_0_#000] active:translate-y-1 active:shadow-[0_2px_0_#000]"
            >
              See the builds <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </Reveal>

      <Marquee items={DEV.marquee} bg="#f3c11b" ink="#111110" />

      {/* -------------------------- About (sky blue, like "Who am I?" on the home page) -------------------------- */}
      <section className="relative z-10 bg-sky text-ink">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-4">
            <Title>About</Title>
          </div>
          <div className="space-y-5 text-xl leading-relaxed text-ink/85 lg:col-span-8">
            {DEV.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        {/* A row of flowers along the bottom edge, softening the cut into the dark section */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-0">
          {GARLAND.map((f, i) => (
            <Flower
              key={i}
              color={f.color}
              filled
              reverse={i % 2 === 1}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${f.x}%`, top: f.y, width: f.size, rotate: `${f.turn}deg` }}
            />
          ))}
        </div>
      </section>

      {/* ------------------------------- Builds ------------------------------- */}
      <section id="builds" className="scroll-mt-8">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-24 sm:px-8 lg:pt-32">
          <Title>Selected builds</Title>
        </div>
        {DEV.builds.map((b) => (
          <Build key={b.name} b={b} />
        ))}
      </section>

      {/* -------------------------- Other web projects -------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <Title>Other web projects</Title>
        <ProjectShowcase items={DEV.more} />
      </section>

      {/* --------------- Research and stack on cream; it curves into the green footer --------------- */}
      <div className="bg-paper text-ink">
      {/* ------------------------------- Papers ------------------------------- */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-12 lg:pt-32">
        <div className="lg:col-span-4">
          <Title>Published research</Title>
        </div>
        <ul className="space-y-4 lg:col-span-8">
          {DEV.papers.map((p) => {
            const inner = (
              <>
                <p className="text-lg leading-snug">
                  {p.title} {p.href && <Arrow />}
                </p>
                <p className="mt-2 text-base font-semibold text-ink/55">{p.venue}</p>
              </>
            );
            return (
              <li key={p.title}>
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="block rounded-2xl border-2 border-ink/10 bg-white/60 p-6 transition-colors hover:border-ink/40">
                    {inner}
                  </a>
                ) : (
                  <div className="rounded-2xl border-2 border-ink/10 bg-white/60 p-6">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* -------------------------------- Stack ------------------------------- */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-40 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Title>Stack</Title>
        </div>
        <div className="space-y-6 lg:col-span-8">
          {DEV.stack.map((s) => (
            <div key={s.group} className="grid gap-3 sm:grid-cols-[80px_1fr]">
              <p className="pt-1 font-display text-xl text-ink/60">{s.group}</p>
              <ul className="flex flex-wrap gap-2 text-sm font-semibold">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full bg-ink/[0.07] px-3 py-1">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="grid gap-3 sm:grid-cols-[80px_1fr]">
            <p className="pt-1 font-display text-xl text-ink/60">Design</p>
            <p className="pt-0.5 text-ink/75">
              Figma, Photoshop, Illustrator.{" "}
              <Link href="/" className="font-semibold text-[#c2408a] underline underline-offset-4 hover:text-ink">
                See my design work
              </Link>
            </p>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
