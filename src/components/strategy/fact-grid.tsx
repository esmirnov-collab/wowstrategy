import { MetricCard } from "@/components/strategy/metric-card";
import type { FactCard } from "@/content/strategy-pages";
import { cn } from "@/lib/utils";

export function FactGrid({ facts, dense = false }: { facts: FactCard[]; dense?: boolean }) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2", dense ? "lg:grid-cols-3 xl:grid-cols-5" : "xl:grid-cols-4")}>
      {facts.map((fact) => (
        <MetricCard
          key={fact.label}
          label={fact.label}
          value={fact.value}
          detail={fact.detail}
          evidence={fact.evidence}
          accent={fact.accent}
        />
      ))}
    </div>
  );
}
