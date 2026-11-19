"use client";

import { usePathname } from "next/navigation";
import { StrategyShell } from "./strategy-shell";

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/present")) return <>{children}</>;
  return <StrategyShell>{children}</StrategyShell>;
}
