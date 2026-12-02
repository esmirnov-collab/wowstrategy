import { CircleDollarSign, Repeat2, Scale } from "lucide-react";
import { InitiativeExplorer } from "@/components/strategy/initiative-explorer";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { Card, CardContent } from "@/components/ui/card";
import { initiatives } from "@/content/initiatives";
import { commercialModels, creatorReinvestment, reinvestmentControls } from "@/content/strategy-pages";

export default function CommercialModelsPage() {
  const commercialInitiatives = initiatives.filter((item) => item.direction === "commercial");

  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><CircleDollarSign className="size-3.5" /> Коммерческие модели</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">CPP - ядро; другие модели подключаются только по готовности данных, контроля и unit-экономики.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Take Rate - отдельный финансовый рычаг. Он не подменяет GP Margin и CM%, которые отражают разные уровни экономики сделки и направления.</p>
      </section>

      <section className="overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)]"><div className="border-b border-white/8 px-6 py-5"><div className="wb-eyebrow">Матрица готовности</div><h2 className="mt-2 text-xl font-semibold text-white">Коммерческая модель выбирается по измеримости, а не по звучанию обещания</h2></div><div className="overflow-x-auto"><table className="w-full min-w-[980px] text-left text-sm"><thead className="bg-white/[0.025] text-xs uppercase tracking-wide text-[var(--wb-muted)]"><tr><th className="px-6 py-4 font-medium">Модель</th><th className="px-4 py-4 font-medium">Готовность</th><th className="px-4 py-4 font-medium">Роль</th><th className="px-4 py-4 font-medium">Предпосылка</th><th className="px-6 py-4 font-medium">Решение</th></tr></thead><tbody>{commercialModels.map((item) => <tr key={item.model} className="border-t border-white/6"><td className="px-6 py-5 font-mono text-base font-semibold text-white">{item.model}</td><td className="px-4 py-5 text-white/85">{item.readiness}</td><td className="px-4 py-5 text-[var(--wb-muted)]">{item.use}</td><td className="px-4 py-5 text-[var(--wb-muted)]">{item.requirement}</td><td className="px-6 py-5 font-medium text-white">{item.decision}</td></tr>)}</tbody></table></div></section>

      <section className="grid gap-5 xl:grid-cols-2">
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow"><Scale className="size-3.5" /> Качество роста</div><div className="mt-2 flex items-center gap-2"><h2 className="text-xl font-semibold text-white">Take Rate, GP Margin и CM% - разные слои</h2><EvidenceBadge evidence="Расчёт" /></div><div className="mt-6 space-y-3">{[
          ["Take Rate", "Коммерческая комиссия Platform в GMV."],
          ["GP Margin", "Валовая прибыль относительно GMV после выплат Supply и эквайринга."],
          ["CM%", "Итоговый вклад после партнёрских выплат, лояльности, ОРД и других переменных расходов."],
        ].map(([term, definition]) => <div key={term} className="grid grid-cols-[120px_1fr] gap-3 border-b border-white/8 pb-3 last:border-0 last:pb-0"><p className="font-mono text-sm text-[var(--wb-teal)]">{term}</p><p className="text-sm leading-6 text-[var(--wb-muted)]">{definition}</p></div>)}</div></CardContent></Card>
        <Card className="border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/6"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow"><Repeat2 className="size-3.5" /> Creator reinvestment</div><h2 className="mt-2 text-xl font-semibold text-white">{creatorReinvestment.title} {creatorReinvestment.bonus}</h2><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">{creatorReinvestment.description}</p><ul className="mt-5 space-y-3">{reinvestmentControls.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-white/85"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--wb-teal)]" />{item}</li>)}</ul></CardContent></Card>
      </section>

      <InitiativeExplorer initiatives={commercialInitiatives} title="Коммерческий контур: зарабатывать на качестве транзакции" />
    </div>
  );
}
