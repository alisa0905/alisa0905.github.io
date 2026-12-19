import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Art } from "@/components/Art";
import { BouncingFlowers } from "@/components/BouncingFlowers";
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

/** Section titles, in the brand font (Londrina Solid). */
function Title({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-display text-[clamp(2.5rem,5vw,4rem)] leading-none text-cream ${className}`}>{children}</h2>;
}

function Arrow() {
  return <span aria-hidden>↗</span>;
}

function Build({ b }: { b: DevBuild }) {
  const asset = b.image ? ASSETS[b.image.asset] : null;
  const poster = b.video ? b.video.replace(/\.mp4$/, ".webp") : asset?.src;
  return (
    <article className="border-t border-cream/10 py-14 lg:py-20">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: b.accent }}>
            {b.kind}
          </p>
          <h3 className="mt-3 font-display text-6xl leading-none text-cream sm:text-7xl">{b.name}</h3>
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
        {/* The pink blob and flower area are 20% bigger than on the home page, to balance the longer headline */}
        <Art name="whoami" hideTitle hideFlowers className="-z-10 origin-bottom-right scale-[1.2]" />
        <BouncingFlowers className="absolute inset-0 h-full w-full" grow={1.2} />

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

        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pb-16 pt-16 sm:px-8 lg:justify-center lg:pb-[12vh] lg:pt-0">
          <p className="rv-text text-sm font-bold uppercase tracking-[0.16em] text-cream/60">Full-stack developer who designs</p>
          <ProximityHeadline
            lines={DEV.hero}
            className="mt-5 font-display text-[clamp(3.5rem,19vw,8rem)] leading-[0.86] tracking-[0.03em] sm:text-[clamp(5rem,15vw,9rem)] lg:text-[min(10vw,14svh)]"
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

      {/* -------------------------------- About ------------------------------- */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 pt-24 sm:px-8 lg:grid-cols-12 lg:pb-32 lg:pt-32">
        <div className="lg:col-span-4">
          <Title>About</Title>
        </div>
        <div className="space-y-5 text-xl leading-relaxed text-cream/85 lg:col-span-8">
          {DEV.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {/* ------------------------------- Builds ------------------------------- */}
      <section id="builds" className="mx-auto max-w-6xl scroll-mt-8 px-5 pb-16 sm:px-8">
        <Title className="mb-10">Selected builds</Title>
        <div>
          {DEV.builds.map((b) => (
            <Build key={b.name} b={b} />
          ))}
        </div>
      </section>

      {/* ---------------------------- More of my work ---------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pb-28 pt-8 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-cream/50">More of my work</p>
            <Title className="mt-3">From my time at Jabrni</Title>
          </div>
          <Link href="/work" className="rounded-full border border-cream/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-cream">
            All projects <Arrow />
          </Link>
        </div>
        <ProjectShowcase slugs={DEV.more} />
      </section>

      {/* ------------------------------- Papers ------------------------------- */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Title>Published research</Title>
        </div>
        <ul className="space-y-4 lg:col-span-8">
          {DEV.papers.map((p) => {
            const inner = (
              <>
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-sun">{p.venue}</p>
                <p className="mt-2 text-lg leading-snug">
                  {p.title} {p.href && <Arrow />}
                </p>
              </>
            );
            return (
              <li key={p.title}>
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="block rounded-2xl border border-cream/10 p-6 transition-colors hover:border-cream/40">
                    {inner}
                  </a>
                ) : (
                  <div className="rounded-2xl border border-cream/10 p-6">{inner}</div>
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
              <p className="pt-1 font-display text-xl text-cream/60">{s.group}</p>
              <ul className="flex flex-wrap gap-2 text-sm font-semibold">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full bg-cream/[0.08] px-3 py-1">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="grid gap-3 sm:grid-cols-[80px_1fr]">
            <p className="pt-1 font-display text-xl text-cream/60">Design</p>
            <p className="pt-0.5 text-cream/75">
              Figma, Photoshop, Illustrator.{" "}
              <Link href="/" className="font-semibold text-pink underline underline-offset-4 hover:text-cream">
                See my design work
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
