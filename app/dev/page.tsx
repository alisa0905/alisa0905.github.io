import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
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

const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: { absolute: "Alisa Bakhareva · Developer" },
  description: DEV.subline,
  openGraph: { title: "Alisa Bakhareva · Developer", description: DEV.subline },
};

/** Colours and tilts for the automation cards, like stickers on a laptop. */
const STICKERS = [
  { bg: "#7cb9e4", flower: "#3883de", tilt: -1.5 },
  { bg: "#e173ae", flower: "#f3c11b", tilt: 1.2 },
  { bg: "#f3c11b", flower: "#e77f23", tilt: 1 },
  { bg: "#e77f23", flower: "#e173ae", tilt: -1.2 },
];

function Label({ children }: { children: React.ReactNode }) {
  return <p className={`${mono.className} text-xs uppercase tracking-[0.18em] text-cream/50`}>{children}</p>;
}

function Arrow() {
  return <span aria-hidden>↗</span>;
}

function Build({ b, index }: { b: DevBuild; index: number }) {
  const asset = b.image ? ASSETS[b.image.asset] : null;
  return (
    <article className="grid gap-6 border-t border-cream/10 py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
      <div className="lg:col-span-5">
        <p className={`${mono.className} text-sm`} style={{ color: b.accent }}>
          {String(index + 1).padStart(2, "0")} · {b.kind}
        </p>
        <h3 className="mt-3 font-display text-5xl leading-none text-cream sm:text-6xl">{b.name}</h3>
        <p className="mt-5 max-w-prose text-base leading-relaxed text-cream/75">{b.body}</p>
        <ul className={`${mono.className} mt-6 flex flex-wrap gap-2 text-xs`}>
          {b.facts.map((f) => (
            <li key={f} className="rounded-full border px-3 py-1" style={{ borderColor: `${b.accent}66`, color: b.accent }}>
              {f}
            </li>
          ))}
        </ul>
        {b.quote && (
          <figure className="mt-7 border-l-2 pl-5" style={{ borderColor: b.accent }}>
            <blockquote className="text-base italic leading-relaxed text-cream/85">&ldquo;{b.quote.text}&rdquo;</blockquote>
            <figcaption className={`${mono.className} mt-3 text-xs text-cream/50`}>— {b.quote.by}</figcaption>
          </figure>
        )}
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
                    ? "rounded-full px-5 py-2.5 text-sm font-semibold text-night transition-opacity hover:opacity-85"
                    : "rounded-full border border-cream/25 px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-cream"
                }
                style={i === 0 ? { background: b.accent } : undefined}
              >
                {l.label} <Arrow />
              </a>
            ))}
          </div>
        )}
      </div>
      {asset && b.image && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-cream/5 lg:col-span-7">
          <Image
            src={asset.src}
            alt={b.image.alt}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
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
            <span className={`${mono.className} rounded-md bg-cream/10 px-2 py-0.5 text-xs text-cream/70`}>dev</span>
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
          <p className={`${mono.className} rv-text text-xs uppercase tracking-[0.18em] text-cream/60`}>Full-stack developer who designs</p>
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
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border-2 border-cream px-7 py-4 text-lg font-bold transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-cream/15"
            >
              Let&apos;s talk
            </a>
          </div>
        </div>
      </Reveal>

      <Marquee items={DEV.marquee} bg="#f3c11b" ink="#111110" />

      {/* -------------------------------- About ------------------------------- */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 pt-24 sm:px-8 lg:grid-cols-12 lg:pb-32 lg:pt-32">
        <div className="lg:col-span-4">
          <Label>About</Label>
        </div>
        <div className="space-y-5 text-xl leading-relaxed text-cream/85 lg:col-span-8">
          {DEV.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {/* ------------------------------- Builds ------------------------------- */}
      <section id="builds" className="mx-auto max-w-6xl scroll-mt-8 px-5 pb-16 sm:px-8">
        <Label>Selected builds</Label>
        <div className="mt-6">
          {DEV.builds.map((b, i) => (
            <Build key={b.name} b={b} index={i} />
          ))}
        </div>
      </section>

      {/* ---------------------------- More of my work ---------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pb-28 pt-8 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Label>More of my work</Label>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4rem)] leading-none">From my time at Jabrni</h2>
          </div>
          <Link href="/work" className="rounded-full border border-cream/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-cream">
            All projects <Arrow />
          </Link>
        </div>
        <ProjectShowcase slugs={DEV.more} />
      </section>

      {/* -------------------------- Automations & skills -------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pb-28 sm:px-8">
        <Label>Automations &amp; Claude skills</Label>
        <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4rem)] leading-none">Little robots I keep around</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {DEV.automations.map((a, i) => {
            const c = STICKERS[i % STICKERS.length];
            return (
              <div
                key={a.title}
                className="group relative overflow-hidden rounded-[28px] p-7 text-night transition-transform duration-500 ease-out hover:rotate-0 hover:scale-[1.02] sm:p-9"
                style={{ background: c.bg, rotate: `${c.tilt}deg` }}
              >
                <Flower
                  color={c.flower}
                  filled
                  className="pointer-events-none absolute -right-10 -top-10 w-36 transition-transform duration-700 group-hover:rotate-45"
                />
                <p className={`${mono.className} text-xs font-medium uppercase tracking-[0.16em] opacity-60`}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className="relative mt-3 font-display text-4xl leading-none">{a.title}</h3>
                <p className="relative mt-4 max-w-sm text-base leading-relaxed text-night/80">{a.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ------------------------------- Papers ------------------------------- */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Label>Published research</Label>
        </div>
        <ul className="space-y-4 lg:col-span-8">
          {DEV.papers.map((p) => {
            const inner = (
              <>
                <p className={`${mono.className} text-xs text-sun`}>{p.venue}</p>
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
          <Label>Stack</Label>
        </div>
        <div className="space-y-6 lg:col-span-8">
          {DEV.stack.map((s) => (
            <div key={s.group} className="grid gap-3 sm:grid-cols-[80px_1fr]">
              <p className={`${mono.className} pt-1 text-sm text-cream/50`}>{s.group}</p>
              <ul className={`${mono.className} flex flex-wrap gap-2 text-sm`}>
                {s.items.map((it) => (
                  <li key={it} className="rounded-md bg-cream/[0.07] px-2.5 py-1">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="grid gap-3 sm:grid-cols-[80px_1fr]">
            <p className={`${mono.className} pt-1 text-sm text-cream/50`}>Design</p>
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
