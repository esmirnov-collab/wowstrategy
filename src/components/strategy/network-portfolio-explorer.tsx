"use client";

import { ArrowUpRight, CheckCircle2, Network, RotateCcw } from "lucide-react";
import { useState } from "react";
import { formatMoney, networkPortfolio } from "@/content/finance";
import { cn } from "@/lib/utils";

export function NetworkPortfolioExplorer() {
  const [selectedNetwork, setSelectedNetwork] = useState(networkPortfolio[0].network);
  const selected = networkPortfolio.find((item) => item.network === selectedNetwork) ?? networkPortfolio[0];

  return (
    <section className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
      <div className="rounded-2xl border border-white/8 bg-[var(--wb-card)] p-5 md:p-6">
        <div className="wb-eyebrow"><Network className="size-3.5" /> Переключатель сети</div>
        <h2 className="mt-2 text-xl font-semibold text-white">Портфель не требует одинаковых ставок</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">Выберите сеть, чтобы раскрыть её текущую роль, contribution и решение по развитию.</p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-2">
          {networkPortfolio.map((item) => <button key={item.network} type="button" onClick={() => setSelectedNetwork(item.network)} className={cn("flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-sm transition-colors", selected.network === item.network ? "border-white/20 bg-white/10 text-white" : "border-white/7 bg-white/[0.02] text-[var(--wb-muted)] hover:bg-white/5 hover:text-white")}><span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />{item.network}</button>)}
        </div>
      </div>
      <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)] p-6 md:p-7">
        <div className="absolute top-0 left-0 h-1 w-full" style={{ backgroundColor: selected.color }} />
        <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold tracking-[0.14em] text-[var(--wb-muted)] uppercase">{selected.network} · 6 месяцев</p><h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">{selected.status}</h3></div><span className="grid size-10 place-items-center rounded-xl bg-white/5"><ArrowUpRight className="size-4 text-white/75" /></span></div>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4"><div><p className="text-[10px] uppercase tracking-wide text-[var(--wb-muted)]">GMV</p><p className="mt-1 font-mono text-lg text-white">{formatMoney(selected.gmv)}</p></div><div><p className="text-[10px] uppercase tracking-wide text-[var(--wb-muted)]">GP</p><p className="mt-1 font-mono text-lg text-white">{formatMoney(selected.gp)}</p></div><div><p className="text-[10px] uppercase tracking-wide text-[var(--wb-muted)]">GP / GMV</p><p className="mt-1 font-mono text-lg text-white">{selected.margin.toLocaleString("ru-RU")} %</p></div><div><p className="text-[10px] uppercase tracking-wide text-[var(--wb-muted)]">Размещений</p><p className="mt-1 font-mono text-lg text-white">{selected.placements.toLocaleString("ru-RU")}</p></div></div>
        <div className="mt-7 rounded-xl border border-white/8 bg-white/[0.025] p-4"><p className="flex items-center gap-2 text-xs font-medium text-white"><CheckCircle2 className="size-3.5 text-[var(--wb-teal)]" />Фокус решения</p><p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">{selected.focus}</p></div>
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/7 bg-white/[0.02] p-3 text-xs leading-5 text-[var(--wb-muted)]"><RotateCcw className="mt-0.5 size-3.5 shrink-0 text-[var(--wb-purple)]" />Статус сети — управленческое решение, а не обещание финансового вклада. Оценка пересматривается вместе с спросом, доступным Supply и стоимостью Data Coverage.</div>
      </div>
    </section>
  );
}
