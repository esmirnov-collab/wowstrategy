"use client";

import Link from "next/link";
import { ArrowUpRight, Filter, Target } from "lucide-react";
import { useMemo, useState } from "react";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { EvidenceSource } from "@/components/strategy/evidence-source";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Evidence } from "@/content/finance";
import { directionLabels, type Initiative, type InitiativeDirection, type Quarter } from "@/content/initiatives";

const evidenceFilters: Array<Evidence | "Все"> = ["Все", "Факт", "Расчёт", "Допущение", "Пилот"];
const directionFilters: Array<InitiativeDirection | "Все"> = ["Все", "direct", "agency", "ugc", "supply", "data", "commercial", "shared"];
const quarterFilters: Array<Quarter | "Все"> = ["Все", "Q1", "Q2", "Q3", "Q4"];
const quarters: Quarter[] = ["Q1", "Q2", "Q3", "Q4"];

const statusTone: Record<Initiative["status"], string> = {
  "Сейчас": "border-[var(--wb-teal)]/25 bg-[var(--wb-teal)]/10 text-[var(--wb-teal)]",
  "Далее": "border-[var(--wb-purple)]/25 bg-[var(--wb-purple)]/10 text-[var(--wb-purple)]",
  "После доказательства": "border-[var(--wb-orange)]/25 bg-[var(--wb-orange)]/10 text-[var(--wb-orange)]",
};

type InitiativeExplorerProps = {
  initiatives: Initiative[];
  title?: string;
  showDirectionFilter?: boolean;
  showQuarterFilter?: boolean;
};

export function InitiativeExplorer({
  initiatives,
  title = "Инициативы и metric contracts",
  showDirectionFilter = false,
  showQuarterFilter = false,
}: InitiativeExplorerProps) {
  const [evidenceFilter, setEvidenceFilter] = useState<Evidence | "Все">("Все");
  const [directionFilter, setDirectionFilter] = useState<InitiativeDirection | "Все">("Все");
  const [quarterFilter, setQuarterFilter] = useState<Quarter | "Все">("Все");
  const titleById = useMemo(() => new Map(initiatives.map((initiative) => [initiative.id, initiative.title])), [initiatives]);

  const filtered = useMemo(
    () => initiatives.filter((initiative) => (
      (evidenceFilter === "Все" || initiative.evidence === evidenceFilter) &&
      (directionFilter === "Все" || initiative.direction === directionFilter) &&
      (quarterFilter === "Все" || initiative.quarter === quarterFilter)
    )),
    [directionFilter, evidenceFilter, initiatives, quarterFilter]
  );

  const hasExtendedFilters = showDirectionFilter || showQuarterFilter;

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="wb-eyebrow"><Target className="size-3.5" /> Контракты инициатив</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">{title}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.025] p-1.5">
          <Filter className="mx-1 size-3.5 text-[var(--wb-muted)]" />
          {evidenceFilters.map((item) => (
            <button key={item} type="button" aria-pressed={evidenceFilter === item} onClick={() => setEvidenceFilter(item)} className={cn("rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors", evidenceFilter === item ? "bg-white/10 text-white" : "text-[var(--wb-muted)] hover:bg-white/5 hover:text-white")}>{item}</button>
          ))}
        </div>
      </div>
      <p className="mt-3 max-w-4xl text-sm leading-6 text-[var(--wb-muted)]">Карточка фиксирует диапазон целевого сдвига драйвера, основание диапазона, пересечения и квартальный путь проверки. Это не обещание GMV/CM и не суммируемый список эффектов.</p>

      {hasExtendedFilters && <div className="mt-4 grid gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3 lg:grid-cols-2"><FilterGroup label="Направление">{directionFilters.map((item) => <FilterButton key={item} active={directionFilter === item} onClick={() => setDirectionFilter(item)}>{item === "Все" ? "Все направления" : directionLabels[item]}</FilterButton>)}</FilterGroup>{showQuarterFilter && <FilterGroup label="Квартал">{quarterFilters.map((item) => <FilterButton key={item} active={quarterFilter === item} onClick={() => setQuarterFilter(item)}>{item}</FilterButton>)}</FilterGroup>}</div>}

      <div className="mt-4 flex items-center justify-between text-xs text-[var(--wb-muted)]"><span>Показано инициатив: <span className="font-mono text-white">{filtered.length}</span> из {initiatives.length}</span>{hasExtendedFilters && <button type="button" onClick={() => { setEvidenceFilter("Все"); setDirectionFilter("Все"); setQuarterFilter("Все"); }} className="text-[var(--wb-teal)] transition-colors hover:text-white">Сбросить фильтры</button>}</div>
      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        {filtered.map((initiative) => {
          const overlapTitles = initiative.overlap.overlapsWith.map((id) => titleById.get(id)).filter(Boolean).join(" · ");
          return (
            <Card key={initiative.id} className="border-white/8 bg-[var(--wb-card)]">
              <CardContent className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("rounded-md border px-2 py-1 text-[10px] font-semibold tracking-wide uppercase", statusTone[initiative.status])}>{initiative.status}</span>
                    <span className="rounded-md bg-white/[0.045] px-2 py-1 text-[10px] text-white/75">{directionLabels[initiative.direction]}</span>
                    <span className="font-mono text-xs text-[var(--wb-muted)]">{initiative.quarter}</span>
                    <EvidenceSource sourceId={initiative.sourceId} compact />
                  </div>
                  <EvidenceBadge evidence={initiative.evidence} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{initiative.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">{initiative.description}</p>

                <div className="mt-4 rounded-xl border border-[var(--wb-teal)]/18 bg-[var(--wb-teal)]/6 p-3.5">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-teal)] uppercase">Потенциальный сдвиг драйвера</p>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"><p className="text-sm text-white/85">{initiative.potentialImpact.metric}</p><p className="font-mono text-sm font-semibold text-[var(--wb-teal)]">{initiative.potentialImpact.range}</p></div>
                  <p className="mt-2 text-xs leading-5 text-[var(--wb-muted)]">Основание: {initiative.potentialImpact.basis}</p>
                </div>

                <div className="mt-4 grid gap-3 border-t border-white/8 pt-4 sm:grid-cols-2">
                  <div><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase">Основная метрика</p><Link href={`/metric-tree?metric=${initiative.primaryMetricId}`} className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[var(--wb-teal)] transition-colors hover:text-white">{initiative.primaryMetric}<ArrowUpRight className="size-3.5" /></Link></div>
                  <div><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase">Вторичные</p><p className="mt-1 text-sm text-white/85">{initiative.secondaryMetrics.join(" · ")}</p></div>
                </div>
                <div className="mt-3 rounded-lg border border-white/7 bg-white/[0.025] px-3 py-2.5 text-xs leading-5 text-[var(--wb-muted)]"><span className="font-medium text-white">Порог допуска: </span>{initiative.threshold}</div>

                <div className="mt-3 rounded-lg border border-[var(--wb-orange)]/14 bg-[var(--wb-orange)]/5 px-3 py-2.5 text-xs leading-5 text-[var(--wb-muted)]"><p><span className="font-medium text-[var(--wb-orange)]">Пересечение: </span>{initiative.overlap.driverGroup}</p><p className="mt-1">{initiative.overlap.rule}</p>{overlapTitles && <p className="mt-1 text-white/60">Связанные ставки: {overlapTitles}</p>}</div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/8 pt-4 sm:grid-cols-4">
                  {quarters.map((quarter) => <div key={quarter} className="rounded-lg bg-white/[0.025] p-2.5"><p className="font-mono text-[10px] font-semibold text-[var(--wb-purple)]">{quarter}</p><p className="mt-1 text-[11px] leading-4 text-[var(--wb-muted)]">{initiative.quarterlyPath[quarter]}</p></div>)}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="mt-5 rounded-xl border border-dashed border-white/10 p-5 text-sm text-[var(--wb-muted)]">Инициатив с выбранным срезом пока нет. Сбросьте один из фильтров.</p>}
    </section>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><p className="mb-2 px-1 text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase">{label}</p><div className="flex flex-wrap gap-1.5">{children}</div></div>;
}

function FilterButton({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return <button type="button" aria-pressed={active} onClick={onClick} className={cn("rounded-lg px-2.5 py-1.5 text-xs transition-colors", active ? "bg-[var(--wb-purple)]/15 text-[var(--wb-purple)]" : "bg-white/[0.035] text-[var(--wb-muted)] hover:bg-white/8 hover:text-white")}>{children}</button>;
}
