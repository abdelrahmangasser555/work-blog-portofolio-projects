"use client";

import { usePathname } from "next/navigation";
import { GlobalFooter } from "@/components/layout/footer";

// Pages that manage their own footer or shouldn't have one
const EXCLUDED_PATHS = ["/admin", "/solutions/drop-out"];

export function ConditionalFooter() {
  const pathname = usePathname();
  if (EXCLUDED_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return null;
  }
  return <GlobalFooter />;
}
