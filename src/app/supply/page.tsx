import { Network, SearchX, ShieldCheck } from "lucide-react";
import { FactGrid } from "@/components/strategy/fact-grid";
import { InitiativeExplorer } from "@/components/strategy/initiative-explorer";
import { NetworkPortfolioExplorer } from "@/components/strategy/network-portfolio-explorer";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatMoney, networkPortfolio } from "@/content/finance";
import { initiatives } from "@/content/initiatives";
import { dataCoverageTargets, supplyFacts } from "@/content/strategy-pages";

export default function SupplyPage() {
  const supplyInitiatives = initiatives.filter((item) => item.direction === "supply");

  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><Network className="size-3.5" /> Supply и соцсети</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">Количество карточек не равно доступному Supply: важнее покрытие реализуемого спроса и надёжность исполнения.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Портфель сетей оценивается по GMV, GP, спросу, доступности и стоимости обогащения данных. Приоритет следует за contribution, а не за числом подключённых площадок.</p>
      </section>

      <FactGrid facts={supplyFacts} />

      <NetworkPortfolioExplorer />

      <section className="overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)]">
        <div className="flex flex-col gap-3 border-b border-white/8 px-6 py-5 md:flex-row md:items-end md:justify-between"><div><div className="wb-eyebrow">Портфель сетей</div><h2 className="mt-2 text-xl font-semibold text-white">Platform за шесть месяцев: direct self-service + агентства</h2></div><EvidenceBadge evidence="Факт" /></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[1000px] text-left text-sm"><thead className="bg-white/[0.025] text-xs uppercase tracking-wide text-[var(--wb-muted)]"><tr><th className="px-6 py-4 font-medium">Сеть</th><th className="px-4 py-4 font-medium">Размещений</th><th className="px-4 py-4 font-medium">GMV</th><th className="px-4 py-4 font-medium">GP</th><th className="px-4 py-4 font-medium">GP / GMV</th><th className="px-4 py-4 font-medium">Средний чек</th><th className="px-6 py-4 font-medium">Решение</th></tr></thead><tbody>{networkPortfolio.map((item) => <tr key={item.network} className="border-t border-white/6"><td className="px-6 py-5 font-medium text-white"><div className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ backgroundColor: item.color }} />{item.network}</div></td><td className="px-4 py-5 font-mono text-white/85">{item.placements.toLocaleString("ru-RU")}</td><td className="px-4 py-5 font-mono text-white">{formatMoney(item.gmv)}</td><td className="px-4 py-5 font-mono text-white/85">{formatMoney(item.gp)}</td><td className="px-4 py-5 font-mono text-white/85">{item.margin.toLocaleString("ru-RU")} %</td><td className="px-4 py-5 font-mono text-white/85">{item.avgCheck.toLocaleString("ru-RU")} ₽</td><td className="px-6 py-5"><p className="font-medium text-white">{item.status}</p><p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{item.focus}</p></td></tr>)}</tbody></table></div>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6"><div className="wb-eyebrow"><SearchX className="size-3.5" /> Спрос до корзины</div><h2 className="mt-2 text-xl font-semibold text-white">Невосполненный спрос на Supply — отрицательный фактор Demand ARPU</h2><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">Его измеряют через пустой поиск, низкий coverage, недобор бюджета, abandoned cart, обратную связь и ручной бриф. Это не просто отсутствие карточки, а потерянный квалифицированный бюджет.</p><div className="mt-5 rounded-xl border border-white/8 bg-white/[0.025] p-4 font-mono text-sm text-white">Gross Bookings ARPU = потенциальный спрос − Unmet Supply Demand</div></CardContent></Card>
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6"><div className="wb-eyebrow"><ShieldCheck className="size-3.5" /> Trust layer</div><h2 className="mt-2 text-xl font-semibold text-white">Надёжность Supply — часть unit-экономики</h2><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">Теги, цена, доступность, расширенная статистика, история, SLA, стоп-тематики и применимые бенчмарки помогают сначала выбрать, а затем заменить кандидата без разрушения медиаплана.</p><div className="mt-5 grid gap-2 sm:grid-cols-3">{dataCoverageTargets.map((target) => <span key={target.label} className={`rounded-lg px-3 py-2 text-center text-xs ${target.tone === "teal" ? "bg-[var(--wb-teal)]/10 text-[var(--wb-teal)]" : target.tone === "purple" ? "bg-[var(--wb-purple)]/10 text-[var(--wb-purple)]" : "bg-[var(--wb-orange)]/10 text-[var(--wb-orange)]"}`}>{target.label}</span>)}</div></CardContent></Card>
      </section>

      <InitiativeExplorer initiatives={supplyInitiatives} title="Supply: качество данных и надёжность исполнения" />
    </div>
  );
}
