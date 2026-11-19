import { CalendarRange, CheckCircle2, Flag } from "lucide-react";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { InitiativeExplorer } from "@/components/strategy/initiative-explorer";
import { Card, CardContent } from "@/components/ui/card";
import { initiatives } from "@/content/initiatives";
import { roadmap } from "@/content/strategy-pages";

export default function RoadmapPage() {
  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><CalendarRange className="size-3.5" /> Квартальная программа</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">Quick Wins → Lock-in → Marketplace идут каскадно: следующий слой начинает работу до полного завершения предыдущего.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Это управленческая карта изменений и решений, а не детальный execution backlog. Каждый квартал связан с конкретными метриками, следующим сдвигом и правилом продолжения ставки.</p>
      </section>

      <section className="relative grid gap-5 xl:grid-cols-2 before:absolute before:inset-y-8 before:left-1/2 before:hidden before:w-px before:bg-white/8 xl:before:block">
        {roadmap.map((item) => <Card key={item.quarter} className="relative overflow-hidden border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="flex items-start justify-between gap-4"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[var(--wb-purple)]/12 font-mono text-sm font-semibold text-[var(--wb-purple)]">{item.quarter}</span><div><h2 className="text-lg font-semibold text-white">{item.title}</h2><p className="mt-1 text-xs text-[var(--wb-muted)]">Квартальный metric contract</p></div></div><EvidenceBadge evidence={item.evidence} /></div><div className="mt-6 grid gap-6"><div><p className="text-[10px] font-semibold tracking-[0.13em] text-[var(--wb-muted)] uppercase">Ключевые изменения</p><ul className="mt-3 grid gap-2">{item.changes.map((change) => <li key={change} className="flex gap-2 text-sm leading-5 text-white/85"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[var(--wb-teal)]" />{change}</li>)}</ul></div><div className="rounded-xl border border-white/8 bg-white/[0.025] p-4"><p className="text-[10px] font-semibold tracking-[0.13em] text-[var(--wb-muted)] uppercase">Сдвиг следующего квартала</p><p className="mt-2 text-sm leading-6 text-white/85">{item.shift}</p></div><div><p className="text-[10px] font-semibold tracking-[0.13em] text-[var(--wb-muted)] uppercase">Metric contract</p><div className="mt-3 flex flex-wrap gap-2">{item.metrics.map((metric) => <span key={metric} className="rounded-md border border-white/8 bg-white/[0.025] px-2.5 py-1.5 text-xs text-[var(--wb-muted)]">{metric}</span>)}</div></div><div className="flex gap-3 border-t border-white/8 pt-4"><Flag className="mt-0.5 size-4 shrink-0 text-[var(--wb-orange)]" /><p className="text-sm leading-6 text-[var(--wb-muted)]"><span className="font-medium text-white">Решение по итогам: </span>{item.decision}</p></div></div></CardContent></Card>)}
      </section>

      <InitiativeExplorer initiatives={initiatives} title="Единый портфель инициатив" showDirectionFilter showQuarterFilter />
    </div>
  );
}
