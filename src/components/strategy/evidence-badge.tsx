import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Evidence } from "@/content/finance";

const tone: Record<Evidence, string> = {
  "Факт": "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  "Расчёт": "border-cyan-400/25 bg-cyan-400/10 text-cyan-200",
  "Допущение": "border-violet-400/25 bg-violet-400/10 text-violet-200",
  "Пилот": "border-orange-400/25 bg-orange-400/10 text-orange-200",
};

export function EvidenceBadge({ evidence }: { evidence: Evidence }) {
  return <Badge variant="outline" className={cn("border text-[10px] tracking-wide", tone[evidence])}>{evidence}</Badge>;
}
