"use client";

import { BarChart3, ChevronRight } from "lucide-react";
import { useState } from "react";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { directionEconomics } from "@/content/finance";
import { directionViews } from "@/content/strategy-pages";
import { cn } from "@/lib/utils";

const accentClasses = {
  teal: "bg-[var(--wb-teal)] text-[var(--wb-navy)]",
  purple: "bg-[var(--wb-purple)] text-white",
  orange: "bg-[var(--wb-orange)] text-[var(--wb-navy)]",
};

export function DirectionEconomicsExplorer() {
  const [selectedId, setSelectedId] = useState(directionViews[0].id);
  const selected = directionViews.find((item) => item.id === selectedId) ?? directionViews[0];
  const economics = directionEconomics.filter((item) => selected.economicsIds.includes(item.id));

  return (
    <section className="overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)]">
      <div className="flex flex-col gap-4 border-b border-white/8 px-6 py-5 md:flex-row md:items-end md:justify-between"><div><div className="wb-eyebrow"><BarChart3 className="size-3.5" /> Сегменты Platform</div><h2 className="mt-2 text-xl font-semibold text-white">Каждое направление имеет свою экономику и правило масштаба</h2></div><div className="flex flex-wrap gap-2">{directionViews.map((item) => <button key={item.id} type="button" onClick={() => setSelectedId(item.id)} className={cn("rounded-lg px-3 py-2 text-xs font-medium transition-colors", selected.id === item.id ? accentClasses[item.accent] : "bg-white/5 text-[var(--wb-muted)] hover:bg-white/10 hover:text-white")}>{item.label}</button>)}</div></div>
      <div className="grid gap-6 p-6 md:p-7 xl:grid-cols-[0.85fr_1.15fr]"><div><div className="flex flex-wrap items-center gap-3"><h3 className="text-2xl font-semibold tracking-tight text-white">{selected.title}</h3><EvidenceBadge evidence={selected.evidence} /></div><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">{selected.description}</p><div className="mt-6 rounded-xl border border-white/8 bg-white/[0.025] p-4"><p className="text-[10px] font-semibold tracking-[0.13em] text-[var(--wb-muted)] uppercase">Правило масштаба</p><p className="mt-2 text-sm leading-6 text-white/85">{selected.scaleRule}</p></div><div className="mt-5"><p className="text-[10px] font-semibold tracking-[0.13em] text-[var(--wb-muted)] uppercase">Ключевые драйверы</p><ul className="mt-3 space-y-2">{selected.drivers.map((driver) => <li key={driver} className="flex gap-2 text-sm leading-5 text-white/85"><ChevronRight className="mt-1 size-3 shrink-0 text-[var(--wb-teal)]" />{driver}</li>)}</ul></div></div><div className="grid content-start gap-3 sm:grid-cols-2">{economics.map((item) => <div key={item.id} className="rounded-xl border border-white/8 bg-white/[0.025] p-4"><p className="text-xs font-medium text-[var(--wb-muted)]">{item.name}</p><div className="mt-4 grid grid-cols-2 gap-3"><div><p className="text-[10px] uppercase text-white/35">GMV / мес.</p><p className="mt-1 font-mono text-base text-white">{item.gmv}</p></div><div><p className="text-[10px] uppercase text-white/35">CM / мес.</p><p className="mt-1 font-mono text-base text-white">{item.cm}</p></div></div><div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs"><span className="text-[var(--wb-muted)]">CM%</span><span className="font-mono text-white">{item.cmRate}</span></div></div>)}</div></div>
    </section>
  );
}
