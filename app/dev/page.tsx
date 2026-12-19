import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import { Flower } from "@/components/Flower";
import { ASSETS } from "@/lib/assets";
import { DEV, type DevBuild } from "@/lib/dev";
import { BOOKING_URL, CONTACT_EMAIL, LINKEDIN_URL } from "@/lib/projects";

/*
 * The developer landing page (/dev). Its own dark look and top bar; the design
 * site's menu and footer are hidden here (components/SiteChrome.tsx).
 * All the text lives in lib/dev.ts.
 */

const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: { absolute: "Alisa Bakhareva · Developer" },
  description: DEV.subline,
  openGraph: { title: "Alisa Bakhareva · Developer", description: DEV.subline },
};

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
      {/* ------------------------------ Top bar ------------------------------ */}
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-6 sm:px-8">
        <p className="flex items-center gap-2 font-display text-2xl">
          Alisa Bakhareva
          <span className={`${mono.className} rounded-md bg-cream/10 px-2 py-0.5 text-xs text-cream/70`}>dev</span>
        </p>
        <nav className="flex items-center gap-2 text-sm font-semibold sm:gap-4">
          <Link href="/" className="hidden px-2 py-2 text-cream/70 transition-colors hover:text-cream sm:block">
            Design work <Arrow />
          </Link>
          <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="rounded-full bg-sun px-4 py-2 text-night transition-opacity hover:opacity-85">
            Book a call
          </a>
        </nav>
      </header>

      {/* -------------------------------- Hero -------------------------------- */}
      <section className="relative mx-auto max-w-6xl overflow-hidden px-5 pb-20 pt-14 sm:px-8 sm:pt-24 lg:pb-28">
        <Flower color="#e173ae" className="pointer-events-none absolute -right-20 top-2 w-40 opacity-40 sm:-right-16 sm:top-6 sm:w-80 sm:opacity-80" />
        <Label>Full-stack developer who designs</Label>
        <h1 className="relative mt-5 max-w-4xl font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.92]">{DEV.hero}</h1>
        <p className="relative mt-8 max-w-2xl text-lg leading-relaxed text-cream/75">{DEV.subline}</p>
        <div className="relative mt-10 flex flex-wrap gap-3">
          <a href="#builds" className="rounded-full bg-cream px-6 py-3 font-semibold text-night transition-opacity hover:opacity-85">
            See the builds
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="rounded-full border border-cream/25 px-6 py-3 font-semibold transition-colors hover:border-cream">
            Email me
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="rounded-full border border-cream/25 px-6 py-3 font-semibold transition-colors hover:border-cream">
            LinkedIn <Arrow />
          </a>
        </div>
      </section>

      {/* -------------------------------- About ------------------------------- */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 sm:px-8 lg:grid-cols-12">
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

      {/* -------------------------- Automations & skills -------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <Label>Automations &amp; Claude skills</Label>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {DEV.automations.map((a) => (
            <div key={a.title} className="rounded-2xl bg-cream/[0.06] p-6">
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-cream/70">{a.body}</p>
            </div>
          ))}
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
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 sm:px-8 lg:grid-cols-12">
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

      {/* ----------------------------- How I work ----------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <Label>How I work</Label>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {DEV.how.map((h, i) => (
            <li key={h.title} className="rounded-2xl border border-cream/10 p-6">
              <p className={`${mono.className} text-sm text-sky`}>{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold">{h.title}</h3>
              <p className="mt-2 leading-relaxed text-cream/70">{h.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------- Closing ------------------------------ */}
      <section className="bg-sun text-night">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-28">
          <h2 className="max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95]">{DEV.closing}</h2>
          <div className="flex flex-wrap gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="rounded-full bg-night px-6 py-3 font-semibold text-cream transition-opacity hover:opacity-85">
              Book a call
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="rounded-full border-2 border-night px-6 py-3 font-semibold transition-colors hover:bg-night hover:text-cream">
              Email me
            </a>
          </div>
        </div>
      </section>

      <footer className={`${mono.className} mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 py-8 text-xs text-cream/50 sm:px-8`}>
        <span>© {new Date().getFullYear()} Alisa Bakhareva · Dubai</span>
        <span className="flex gap-5">
          <Link href="/" className="hover:text-cream">alisabakhareva.me</Link>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-cream">LinkedIn</a>
        </span>
      </footer>
    </div>
  );
}
