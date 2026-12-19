"use client";

import { usePathname } from "next/navigation";

/** Hides the design site's menu on pages that have their own top bar (the developer page, /dev). */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/dev")) return null;
  return <>{children}</>;
}
