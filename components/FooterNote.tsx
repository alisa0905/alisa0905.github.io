"use client";

import { usePathname } from "next/navigation";
import { DEV } from "@/lib/dev";

/** The small line under the email in the footer. The developer page (/dev) gets its own closing line. */
export function FooterNote() {
  const pathname = usePathname();
  return <>{pathname?.startsWith("/dev") ? DEV.closing : "Based in Dubai, UAE"}</>;
}
