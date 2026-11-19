import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { EvidenceBadge } from "./evidence-badge";
import type { Evidence } from "@/content/finance";

const accents: Record<string, string> = {
  teal: "bg-[var(--wb-teal)] shadow-[0_0_28px_rgba(54,213,197,0.18)]",
  purple: "bg-[var(--wb-purple)] shadow-[0_0_28px_rgba(128,100,255,0.18)]",
  orange: "bg-[var(--wb-orange)] shadow-[0_0_28px_rgba(255,179,90,0.16)]",
  muted: "bg-[var(--wb-muted)]",
};

export function MetricCard({
  label,
  value,
  detail,
  accent = "teal",
  evidence,
  className,
}: {
  label: string;
  value: string;
  detail: string;
  accent?: string;
  evidence?: Evidence;
  className?: string;
}) {
  return (
    <Card className={cn("relative overflow-hidden border-white/8 bg-[var(--wb-card)]", className)}>
      <span className={cn("absolute top-0 left-0 h-1 w-full", accents[accent] ?? accents.teal)} />
      <CardContent className="p-5">
        <div className="mb-5 flex items-start justify-between gap-3">
          <p className="max-w-[75%] text-xs font-medium tracking-wide text-[var(--wb-muted)] uppercase">{label}</p>
          {evidence ? <EvidenceBadge evidence={evidence} /> : <ArrowUpRight className="size-4 text-[var(--wb-muted)]" />}
        </div>
        <p className="font-mono text-2xl font-semibold tracking-[-0.04em] text-white">{value}</p>
        <p className="mt-2 min-h-10 text-sm leading-5 text-[var(--wb-muted)]">{detail}</p>
      </CardContent>
    </Card>
  );
}
