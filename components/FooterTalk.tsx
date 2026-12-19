"use client";

import { usePathname } from "next/navigation";
import { DEV } from "@/lib/dev";
import { BOOKING_URL } from "@/lib/projects";
import { TalkArc } from "./TalkArc";

/**
 * The big heading in the green footer: the curved "Let's Talk" everywhere,
 * except on the developer page (/dev), which shows its own closing line
 * (DEV.closing in lib/dev.ts), tilted like the arc and linking to a call.
 */
export function FooterTalk({ id, className, wide }: { id: string; className?: string; wide?: boolean }) {
  const pathname = usePathname();
  if (!pathname?.startsWith("/dev")) return <TalkArc id={id} className={className} />;
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noreferrer"
      className={`${className ?? ""} block -rotate-3 text-balance text-center font-display leading-[0.95] text-cream transition-colors hover:text-sun ${
        wide ? "max-w-[calc(var(--u)*62)] text-[calc(var(--u)*5.4)]" : "text-[clamp(2.25rem,10vw,3.5rem)]"
      }`}
    >
      {DEV.closing}
    </a>
  );
}
