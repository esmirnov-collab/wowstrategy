import { CircleDollarSign, Scale } from "lucide-react";
import { ThresholdChart } from "@/components/charts/threshold-chart";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { DirectionEconomicsExplorer } from "@/components/strategy/direction-economics-explorer";
import { MetricCard } from "@/components/strategy/metric-card";
import { Card, CardContent } from "@/components/ui/card";
import { directionEconomics, financialMetricContracts, financialThresholds } from "@/content/finance";
import { platformScope } from "@/content/strategy-pages";

export default function EconomicsPage() {
  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><CircleDollarSign className="size-3.5" /> Экономика Platform</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">Финансовая модель отделяет Platform от managed-направлений и не смешивает GMV, GP, Adjusted GP, CM и Take Rate.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Стратегия управляется текущей базой и уровнями ТБУ. Целевой выходной темп — рабочее допущение; его драйверы проверяются через Fill Rate, Retention, Supply и cost-to-serve.</p>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {financialThresholds.map((item) => (
          <MetricCard
            key={item.id}
            label={item.label}
            value={item.gmv}
            detail={`CM ${item.cm} · ${item.detail}`}
            accent={item.tone}
            evidence={item.evidence}
          />
        ))}
      </div>

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-white/8 bg-[var(--wb-card)]">
          <CardContent className="p-6 md:p-7">
            <div className="wb-eyebrow">Финансовая траектория</div>
            <h2 className="mt-2 text-xl font-semibold text-white">GMV-пороги Platform, млн ₽ в месяц</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">Не прогноз: управленческая лестница, которая задаёт уровень необходимого CM и смысл продуктовых приоритетов.</p>
            <div className="mt-3"><ThresholdChart /></div>
          </CardContent>
        </Card>
        <Card className="border-white/8 bg-[var(--wb-card)]">
          <CardContent className="p-6 md:p-7">
            <div className="wb-eyebrow"><Scale className="size-3.5" /> Граница P&L</div>
            <h2 className="mt-2 text-xl font-semibold text-white">Что засчитывается в Platform</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--wb-teal)]">Входит</p>
                <ul className="mt-3 space-y-2">
                  {platformScope.included.slice(0, 3).map((item) => <li key={item} className="text-sm leading-5 text-white/85">• {item}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--wb-red)]">Не входит</p>
                <ul className="mt-3 space-y-2">
                  {platformScope.excluded.slice(0, 3).map((item) => <li key={item} className="text-sm leading-5 text-white/85">• {item}</li>)}
                </ul>
              </div>
            </div>
            <p className="mt-5 border-t border-white/8 pt-4 text-sm leading-6 text-[var(--wb-muted)]">UGC на платформе остаётся в scope продукта, но имеет нулевой вклад в базовый P&L, пока не пройдёт отдельную unit-экономику.</p>
          </CardContent>
        </Card>
      </section>

      <section className="overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)]">
        <div className="flex flex-col gap-3 border-b border-white/8 px-6 py-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="wb-eyebrow">Финансовый contract</div>
            <h2 className="mt-1 text-xl font-semibold text-white">Слои считаются и управляются раздельно</h2>
          </div>
          <p className="max-w-xl text-xs leading-5 text-[var(--wb-muted)]">Adjusted GP — не новый порог и не продуктовый KPI. До утверждения финансовой функцией он служит только прозрачной сверкой корректировок и не подменяет GP или CM.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px] text-left text-sm">
            <thead className="bg-white/[0.025] text-xs uppercase tracking-wide text-[var(--wb-muted)]">
              <tr>
                <th className="px-6 py-4 font-medium">Слой</th>
                <th className="px-4 py-4 font-medium">Формула и признание</th>
                <th className="px-4 py-4 font-medium">Управленческий смысл</th>
                <th className="px-6 py-4 font-medium">Граница и статус</th>
              </tr>
            </thead>
            <tbody>
              {financialMetricContracts.map((item) => (
                <tr key={item.id} className="border-t border-white/6 align-top">
                  <td className="px-6 py-5">
                    <p className="text-xs text-[var(--wb-muted)]">{item.layer}</p>
                    <p className="mt-1 font-mono font-medium text-[var(--wb-teal)]">{item.label}</p>
                    <div className="mt-2"><EvidenceBadge evidence={item.evidence} /></div>
                  </td>
                  <td className="px-4 py-5">
                    <p className="font-mono text-xs leading-5 text-white/90">{item.formula}</p>
                    <p className="mt-2 text-xs leading-5 text-[var(--wb-muted)]">{item.recognition}</p>
                  </td>
                  <td className="px-4 py-5 text-sm leading-6 text-white/85">{item.managementUse}</td>
                  <td className="px-6 py-5">
                    <p className="text-xs leading-5 text-[var(--wb-muted)]">Не заменяет: {item.notSubstituteFor}</p>
                    <span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase ${item.status === "Согласовано для MVP" ? "bg-[var(--wb-teal)]/12 text-[var(--wb-teal)]" : "bg-[var(--wb-orange)]/12 text-[var(--wb-orange)]"}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <DirectionEconomicsExplorer />

      <section className="overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)]">
        <div className="flex flex-col gap-3 border-b border-white/8 px-6 py-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="wb-eyebrow">Целевой выходной темп Platform</div>
            <h2 className="mt-1 text-xl font-semibold text-white">Unit-экономика направлений</h2>
          </div>
          <p className="text-xs text-[var(--wb-muted)]">Все значения — в месяц</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-white/[0.025] text-xs uppercase tracking-wide text-[var(--wb-muted)]">
              <tr>
                <th className="px-6 py-4 font-medium">Направление</th>
                <th className="px-4 py-4 font-medium">Юниты</th>
                <th className="px-4 py-4 font-medium">GMV / мес.</th>
                <th className="px-4 py-4 font-medium">CM %</th>
                <th className="px-4 py-4 font-medium">CM / мес.</th>
                <th className="px-6 py-4 font-medium">Роль</th>
              </tr>
            </thead>
            <tbody>
              {directionEconomics.map((item) => (
                <tr key={item.id} className="border-t border-white/6">
                  <td className="px-6 py-5 font-medium text-white">
                    <div className="flex items-center gap-2">
                      <span className={`size-2 rounded-full ${item.color === "teal" ? "bg-[var(--wb-teal)]" : item.color === "purple" ? "bg-[var(--wb-purple)]" : "bg-[var(--wb-orange)]"}`} />
                      {item.name}
                    </div>
                  </td>
                  <td className="px-4 py-5 font-mono text-white/80">{item.units}</td>
                  <td className="px-4 py-5 font-mono text-white">{item.gmv}</td>
                  <td className="px-4 py-5 font-mono text-white">{item.cmRate}</td>
                  <td className="px-4 py-5 font-mono text-white">{item.cm}</td>
                  <td className="px-6 py-5 text-[var(--wb-muted)]">
                    <div className="flex items-center gap-2"><span>{item.role}</span><EvidenceBadge evidence={item.evidence} /></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
