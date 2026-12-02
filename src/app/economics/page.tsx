import { CircleDollarSign, Database, ExternalLink, FlaskConical, History, Scale } from "lucide-react";
import { ThresholdChart } from "@/components/charts/threshold-chart";
import { DirectionEconomicsExplorer } from "@/components/strategy/direction-economics-explorer";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { EvidenceSource } from "@/components/strategy/evidence-source";
import { MetricCard } from "@/components/strategy/metric-card";
import { Card, CardContent } from "@/components/ui/card";
import { directionEconomics, economicsDataSource, financialMetricContracts, financialThresholds, scenarioSensitivity } from "@/content/finance";
import { historicalPlatformPnl, historicalPlatformPnlJulSep, historicalPlatformPnlSourceId } from "@/content/historical-platform-pnl";
import { platformScope } from "@/content/strategy-pages";

export default function EconomicsPage() {
  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><CircleDollarSign className="size-3.5" /> Экономика Platform</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">Экономика идёт сверху вниз: от ТБУ и финансовых ограничений к дефициту драйверов - а не от списка инициатив.</h1>
        <p className="mt-5 max-w-4xl text-base leading-7 text-[var(--wb-muted)]">Текущий коридор, ТБУ-1, top-down ориентир 2027 и ТБУ-2 - разные уровни управленческой рамки. Run-rate включённых гипотез - отдельная sensitivity-модель, которая не становится целью и не доказывает достижимость ориентира.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <Card className="border-[var(--wb-teal)]/18 bg-[var(--wb-teal)]/6">
          <CardContent className="p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="wb-eyebrow"><Database className="size-3.5" /> Источник экономики</div><h2 className="mt-2 text-lg font-semibold text-white">{economicsDataSource.label} · {economicsDataSource.location}</h2></div><span className="rounded-full bg-[var(--wb-teal)]/12 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[var(--wb-teal)] uppercase">{economicsDataSource.status}</span></div>
            <p className="mt-3 text-sm leading-6 text-white/85">Проверенный snapshot contract-вкладки: {economicsDataSource.sourceRange}. Обновлён {economicsDataSource.refreshedAt}.</p>
            <p className="mt-2 text-xs leading-5 text-[var(--wb-muted)]">{economicsDataSource.migration}</p>
            <a href={economicsDataSource.sourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--wb-teal)] transition-colors hover:text-white">Открыть таблицу-контракт <ExternalLink className="size-3.5" /></a>
          </CardContent>
        </Card>
        <EvidenceSource sourceId={economicsDataSource.id} />
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {financialThresholds.map((item) => (
          <MetricCard key={item.id} label={item.label} value={item.gmv} detail={`CM ${item.cm} · ${item.detail}`} accent={item.tone} evidence={item.evidence} />
        ))}
      </div>

      <section className="overflow-hidden rounded-2xl border border-[var(--wb-teal)]/18 bg-[var(--wb-card)]">
        <div className="flex flex-col gap-3 border-b border-white/8 px-6 py-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="wb-eyebrow"><History className="size-3.5" /> Исторический P&L направления</div>
            <h2 className="mt-1 text-xl font-semibold text-white">Platform: published GMV, CM и нагрузка направления</h2>
          </div>
          <EvidenceSource sourceId={historicalPlatformPnlSourceId} compact />
        </div>
        <p className="px-6 pt-4 text-sm leading-6 text-[var(--wb-muted)]">Факт за июнь-сентябрь 2026. Services и UGC исключены; GMV признаётся при published, эквайринг включён в COGS. Это исторический источник, а не текущий rolling baseline.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[1080px] text-left text-sm">
            <thead className="bg-white/[0.025] text-xs uppercase tracking-wide text-[var(--wb-muted)]"><tr><th className="px-6 py-4 font-medium">Месяц</th><th className="px-4 py-4 font-medium">Published GMV</th><th className="px-4 py-4 font-medium">GP</th><th className="px-4 py-4 font-medium">CM</th><th className="px-4 py-4 font-medium">CM%</th><th className="px-4 py-4 font-medium">Прямой OPEX</th><th className="px-4 py-4 font-medium">Level 1</th><th className="px-6 py-4 font-medium">Segment EBITDA</th></tr></thead>
            <tbody>{historicalPlatformPnl.map((item) => <tr key={item.month} className="border-t border-white/6"><td className="px-6 py-4 font-medium text-white">{item.month}</td><td className="px-4 py-4 font-mono text-white">{item.gmv}</td><td className="px-4 py-4 font-mono text-white/85">{item.gp}</td><td className="px-4 py-4 font-mono text-[var(--wb-teal)]">{item.cm}</td><td className="px-4 py-4 font-mono text-[var(--wb-teal)]">{item.cmRate}</td><td className="px-4 py-4 font-mono text-white/75">{item.directOpex}</td><td className="px-4 py-4 font-mono text-[var(--wb-orange)]">{item.levelOne}</td><td className="px-6 py-4 font-mono text-white/75">{item.segmentEbitda}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="grid gap-3 border-t border-white/8 px-6 py-5 md:grid-cols-2 xl:grid-cols-5">
          <p className="text-xs leading-5 text-[var(--wb-muted)]"><span className="block font-medium text-white">{historicalPlatformPnlJulSep.period}</span>Исторический corridor из доступных последних трёх месяцев.</p>
          <p className="text-xs leading-5 text-[var(--wb-muted)]"><span className="block font-mono font-medium text-white">{historicalPlatformPnlJulSep.gmv}</span>Средний GMV.</p>
          <p className="text-xs leading-5 text-[var(--wb-muted)]"><span className="block font-mono font-medium text-[var(--wb-teal)]">{historicalPlatformPnlJulSep.cm} · {historicalPlatformPnlJulSep.cmRate}</span>Средний CM и взвешенный CM%.</p>
          <p className="text-xs leading-5 text-[var(--wb-muted)]"><span className="block font-mono font-medium text-[var(--wb-orange)]">{historicalPlatformPnlJulSep.levelOne}</span>Прямой результат.</p>
          <p className="text-xs leading-5 text-[var(--wb-muted)]"><span className="block font-mono font-medium text-white">{historicalPlatformPnlJulSep.segmentEbitda}</span>Полная нагрузка направления.</p>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-white/8 bg-[var(--wb-card)]">
          <CardContent className="p-6 md:p-7">
            <div className="wb-eyebrow">Финансовая траектория</div>
            <h2 className="mt-2 text-xl font-semibold text-white">GMV-пороги Platform, млн ₽ в месяц</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">Не прогноз: управленческая лестница, которая задаёт необходимый CM и смысл продуктовых приоритетов.</p>
            <div className="mt-3"><ThresholdChart /></div>
          </CardContent>
        </Card>
        <Card className="border-white/8 bg-[var(--wb-card)]">
          <CardContent className="p-6 md:p-7">
            <div className="wb-eyebrow"><Scale className="size-3.5" /> Граница P&L</div>
            <h2 className="mt-2 text-xl font-semibold text-white">Что засчитывается в Platform</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2"><div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--wb-teal)]">Входит</p><ul className="mt-3 space-y-2">{platformScope.included.slice(0, 3).map((item) => <li key={item} className="text-sm leading-5 text-white/85">• {item}</li>)}</ul></div><div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--wb-red)]">Не входит</p><ul className="mt-3 space-y-2">{platformScope.excluded.slice(0, 3).map((item) => <li key={item} className="text-sm leading-5 text-white/85">• {item}</li>)}</ul></div></div>
            <p className="mt-5 border-t border-white/8 pt-4 text-sm leading-6 text-[var(--wb-muted)]">UGC на платформе остаётся в scope продукта, но имеет нулевой вклад в базовый P&L, пока не пройдёт отдельную unit-экономику.</p>
          </CardContent>
        </Card>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[var(--wb-orange)]/18 bg-[var(--wb-card)]">
        <div className="flex flex-col gap-3 border-b border-white/8 px-6 py-5 md:flex-row md:items-end md:justify-between"><div><div className="wb-eyebrow"><FlaskConical className="size-3.5" /> Сценарная чувствительность</div><h2 className="mt-1 text-xl font-semibold text-white">Run-rate включённых гипотез - проверка сценария, не top-down цель</h2></div><EvidenceBadge evidence="Расчёт" /></div>
        <p className="px-6 pt-4 text-sm leading-6 text-[var(--wb-muted)]">Это отдельный слой из <span className="font-mono text-white/85">моделирование</span>: включённые переключатели меняют драйверы и run-rate. Инициативы пересекаются, поэтому значения не интерпретируются как сумма обещанных вкладов.</p>
        <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[1040px] text-left text-sm"><thead className="bg-white/[0.025] text-xs uppercase tracking-wide text-[var(--wb-muted)]"><tr><th className="px-6 py-4 font-medium">Квартал</th><th className="px-4 py-4 font-medium">Гипотез</th><th className="px-4 py-4 font-medium">Fill Rate</th><th className="px-4 py-4 font-medium">Retention</th><th className="px-4 py-4 font-medium">CM%</th><th className="px-4 py-4 font-medium">GMV run-rate</th><th className="px-4 py-4 font-medium">CM run-rate</th><th className="px-6 py-4 font-medium">Отклонение от ТБУ-1</th></tr></thead><tbody>{scenarioSensitivity.map((item) => <tr key={item.quarter} className="border-t border-white/6"><td className="px-6 py-4 font-mono font-semibold text-[var(--wb-orange)]">{item.quarter}</td><td className="px-4 py-4 font-mono text-white/85">{item.activeHypotheses}</td><td className="px-4 py-4 font-mono text-white/85">{item.fillRate}</td><td className="px-4 py-4 font-mono text-white/85">{item.retention}</td><td className="px-4 py-4 font-mono text-white/85">{item.cmRate}</td><td className="px-4 py-4 font-mono text-white">{item.gmv}</td><td className="px-4 py-4 font-mono text-white">{item.cm}</td><td className="px-6 py-4 font-mono text-[var(--wb-teal)]">{item.versusLevel1}</td></tr>)}</tbody></table></div>
        <p className="border-t border-white/8 px-6 py-4 text-xs leading-5 text-[var(--wb-muted)]">Источник: <span className="font-mono">portal_economics!A12:K16</span>. Q2-Q4 отражают один и тот же текущий набор 11 включённых гипотез; это не означает, что эффект гарантирован или уже реализован.</p>
      </section>

      <section className="overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)]">
        <div className="flex flex-col gap-3 border-b border-white/8 px-6 py-5 md:flex-row md:items-end md:justify-between"><div><div className="wb-eyebrow">Финансовый contract</div><h2 className="mt-1 text-xl font-semibold text-white">Слои считаются и управляются раздельно</h2></div><p className="max-w-xl text-xs leading-5 text-[var(--wb-muted)]">Adjusted GP - не новый порог и не продуктовый KPI. До утверждения финансовой функцией он служит только прозрачной сверкой корректировок и не подменяет GP или CM.</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[1180px] text-left text-sm"><thead className="bg-white/[0.025] text-xs uppercase tracking-wide text-[var(--wb-muted)]"><tr><th className="px-6 py-4 font-medium">Слой</th><th className="px-4 py-4 font-medium">Формула и признание</th><th className="px-4 py-4 font-medium">Управленческий смысл</th><th className="px-6 py-4 font-medium">Граница и статус</th></tr></thead><tbody>{financialMetricContracts.map((item) => <tr key={item.id} className="border-t border-white/6 align-top"><td className="px-6 py-5"><p className="text-xs text-[var(--wb-muted)]">{item.layer}</p><p className="mt-1 font-mono font-medium text-[var(--wb-teal)]">{item.label}</p><div className="mt-2"><EvidenceBadge evidence={item.evidence} /></div></td><td className="px-4 py-5"><p className="font-mono text-xs leading-5 text-white/90">{item.formula}</p><p className="mt-2 text-xs leading-5 text-[var(--wb-muted)]">{item.recognition}</p></td><td className="px-4 py-5 text-sm leading-6 text-white/85">{item.managementUse}</td><td className="px-6 py-5"><p className="text-xs leading-5 text-[var(--wb-muted)]">Не заменяет: {item.notSubstituteFor}</p><span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase ${item.status === "Согласовано для MVP" ? "bg-[var(--wb-teal)]/12 text-[var(--wb-teal)]" : "bg-[var(--wb-orange)]/12 text-[var(--wb-orange)]"}`}>{item.status}</span></td></tr>)}</tbody></table></div>
      </section>

      <DirectionEconomicsExplorer />

      <section className="overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)]">
        <div className="flex flex-col gap-3 border-b border-white/8 px-6 py-5 md:flex-row md:items-end md:justify-between"><div><div className="wb-eyebrow">Top-down ориентир 2027</div><h2 className="mt-1 text-xl font-semibold text-white">Unit-экономика направлений</h2></div><p className="text-xs text-[var(--wb-muted)]">Все значения - в месяц; UGC не входит в base</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-white/[0.025] text-xs uppercase tracking-wide text-[var(--wb-muted)]"><tr><th className="px-6 py-4 font-medium">Направление</th><th className="px-4 py-4 font-medium">Юниты</th><th className="px-4 py-4 font-medium">GMV / мес.</th><th className="px-4 py-4 font-medium">CM %</th><th className="px-4 py-4 font-medium">CM / мес.</th><th className="px-6 py-4 font-medium">Роль</th></tr></thead><tbody>{directionEconomics.map((item) => <tr key={item.id} className="border-t border-white/6"><td className="px-6 py-5 font-medium text-white"><div className="flex items-center gap-2"><span className={`size-2 rounded-full ${item.color === "teal" ? "bg-[var(--wb-teal)]" : item.color === "purple" ? "bg-[var(--wb-purple)]" : "bg-[var(--wb-orange)]"}`} />{item.name}</div></td><td className="px-4 py-5 font-mono text-white/80">{item.units}</td><td className="px-4 py-5 font-mono text-white">{item.gmv}</td><td className="px-4 py-5 font-mono text-white">{item.cmRate}</td><td className="px-4 py-5 font-mono text-white">{item.cm}</td><td className="px-6 py-5 text-[var(--wb-muted)]"><div className="flex items-center gap-2"><span>{item.role}</span><EvidenceBadge evidence={item.evidence} /></div></td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
