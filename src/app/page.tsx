import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CircleDollarSign,
  DatabaseZap,
  Gauge,
  Handshake,
  Presentation,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { financialThresholds, type Evidence } from "@/content/finance";
import { MetricCard } from "@/components/strategy/metric-card";

const priorityMetrics: Array<{ label: string; value: string; detail: string; evidence: Evidence; accent: "teal" | "purple" | "orange" }> = [
  { label: "Fill Rate по деньгам", value: "59%", detail: "Октябрь 2026. Реализация созданного спроса в published GMV.", evidence: "Факт", accent: "teal" },
  { label: "Activity Retention", value: "40%", detail: "Октябрь 2026. Повторный GMV в следующем месяце.", evidence: "Факт", accent: "purple" },
  { label: "Расчётный LT", value: "1,67 мес.", detail: "Октябрь 2026. Требует подтверждения зрелыми когортами.", evidence: "Расчёт", accent: "orange" },
];

const growthPath = [
  {
    number: "01",
    title: "Надёжно исполнить первую кампанию",
    detail: "Статусы, резерв, замены, SLA и качественные данные Supply должны уменьшать потери между Gross Bookings и published GMV.",
    metric: "Fill Rate · auto-timeout · время замены",
    href: "/direct",
    icon: Gauge,
    tone: "teal",
  },
  {
    number: "02",
    title: "Сделать следующую кампанию повторяемой",
    detail: "Отчёт, клонирование, шаблоны, реактивация и Agency Workspace должны увеличивать возвращаемость без постоянного ручного сопровождения.",
    metric: "Activity / Cash Retention · LT · churn",
    href: "/metric-tree?metric=retention",
    icon: RefreshCw,
    tone: "purple",
  },
  {
    number: "03",
    title: "Увеличивать Demand после прохождения gates",
    detail: "Широкое привлечение усиливается после подтверждения исполнения, возвращаемости, CM, Supply/data readiness и качества измерения.",
    metric: "CM% · cost-to-serve · Supply/data readiness",
    href: "/governance",
    icon: ShieldCheck,
    tone: "orange",
  },
] as const;

const workspaces = [
  { title: "Крупный Direct", detail: "Influence-бюджет от 1 млн ₽/мес.; портфель кампаний и контроль результата.", icon: BriefcaseBusiness, href: "/direct" },
  { title: "Остальной self-service", detail: "Упрощённый самостоятельный маршрут без перевода проблемы в managed.", icon: Gauge, href: "/direct" },
  { title: "Агентства", detail: "Agency Workspace для ролей, брендов, документов и повторяемого портфеля.", icon: Handshake, href: "/agencies" },
  { title: "Креаторы и Supply", detail: "Доступность, статусы, SLA и качественные заказы как основа ликвидности.", icon: DatabaseZap, href: "/supply" },
] as const;

export default function HomePage() {
  return (
    <div className="wb-page-shell space-y-11 pb-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/8 bg-[linear-gradient(120deg,rgba(128,100,255,0.16),rgba(10,18,32,0.25)_45%,rgba(54,213,197,0.08))] px-6 py-8 md:px-10 md:py-11">
        <div className="absolute -top-24 right-0 size-80 rounded-full bg-[var(--wb-purple)]/10 blur-3xl" />
        <div className="relative max-w-5xl">
          <div className="wb-eyebrow"><Presentation className="size-3.5" /> Platform Strategy 2027</div>
          <h1 className="mt-4 text-[28px] font-semibold tracking-[-0.05em] text-white md:text-[46px] md:leading-[1.04]">Платформа полного цикла работы с influence-маркетингом.</h1>
          <p className="mt-6 max-w-4xl text-base leading-7 text-[var(--wb-muted)] md:text-lg">WOWBlogger соединяет спрос, Supply, транзакцию, данные и доверие. Platform P&L включает direct self-service и агентства; Full Service, managed UGC и неподтверждённые новые продукты не используются для закрытия базового плана.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button className="bg-[var(--wb-teal)] text-[var(--wb-navy)] hover:bg-[var(--wb-teal)]/90" asChild><Link href="/present?slide=1"><Presentation className="size-4" />Открыть защиту</Link></Button>
            <Button variant="outline" className="border-white/10 bg-white/[0.04] text-white hover:bg-white/10 hover:text-white" asChild><Link href="/economics">Экономика Platform<ArrowRight className="size-4" /></Link></Button>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow">Приоритет ближайшего периода</div><h2 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight text-white">Сначала реализовать созданный спрос, затем увеличить возвращаемость и LT.</h2><p className="mt-4 max-w-3xl text-sm leading-6 text-[var(--wb-muted)]">LTV - следствие CM первой и повторных кампаний. Управление начинается с Fill Rate, Activity/Cash Retention, churn, LT и стоимости обслуживания по сегментам.</p><div className="mt-6 flex flex-wrap gap-2"><span className="rounded-full border border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/8 px-3 py-1.5 text-xs text-[var(--wb-teal)]">Fill Rate</span><ArrowRight className="mt-1 size-4 text-white/25" /><span className="rounded-full border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/8 px-3 py-1.5 text-xs text-[var(--wb-purple)]">Возвращаемость / LT</span><ArrowRight className="mt-1 size-4 text-white/25" /><span className="rounded-full border border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/8 px-3 py-1.5 text-xs text-[var(--wb-orange)]">Устойчивый CM</span></div></CardContent></Card>
        <Card className="border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/6"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow text-[var(--wb-orange)]"><ShieldCheck className="size-3.5" /> Правило роста</div><h2 className="mt-2 text-xl font-semibold text-white">Demand масштабируется по gates, а не по календарю.</h2><p className="mt-4 text-sm leading-6 text-[var(--wb-muted)]">Перед широким ростом должны быть подтверждены исполнение первой кампании, возвращаемость, CM, Supply/data readiness и качество измерения минимум в двух последовательных периодах.</p><Button variant="outline" className="mt-6 border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white" asChild><Link href="/governance">Открыть gates<ArrowRight className="size-4" /></Link></Button></CardContent></Card>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4"><div><div className="wb-eyebrow">Текущая диагностическая точка</div><h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Исполнение и возвращаемость - видимые ограничения текущей экономики.</h2></div><p className="max-w-sm text-xs leading-5 text-[var(--wb-muted)]">Все показатели ниже относятся к октябрю 2026 и не заменяют будущий rolling baseline за три закрытых месяца.</p></div>
        <div className="grid gap-4 md:grid-cols-3">{priorityMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}</div>
      </section>

      <section>
        <div className="mb-4"><div className="wb-eyebrow">Путь роста</div><h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Три последовательных продуктовых контура.</h2></div>
        <div className="grid gap-4 lg:grid-cols-3">{growthPath.map((step) => { const Icon = step.icon; const tone = step.tone === "teal" ? "text-[var(--wb-teal)] bg-[var(--wb-teal)]/10" : step.tone === "purple" ? "text-[var(--wb-purple)] bg-[var(--wb-purple)]/10" : "text-[var(--wb-orange)] bg-[var(--wb-orange)]/10"; return <Link key={step.number} href={step.href} className="group"><Card className="h-full border-white/8 bg-[var(--wb-card)] transition-all hover:-translate-y-1 hover:border-white/20 hover:bg-[var(--wb-card-2)]"><CardContent className="p-6"><div className="flex items-center justify-between"><span className="font-mono text-xs text-[var(--wb-muted)]">{step.number}</span><span className={`grid size-9 place-items-center rounded-xl ${tone}`}><Icon className="size-4" /></span></div><h3 className="mt-6 text-lg font-semibold text-white">{step.title}</h3><p className="mt-3 min-h-20 text-sm leading-6 text-[var(--wb-muted)]">{step.detail}</p><p className="mt-5 border-t border-white/8 pt-4 text-xs font-medium text-white/80">{step.metric}</p></CardContent></Card></Link>; })}</div>
      </section>

      <section>
        <div className="mb-4"><div className="wb-eyebrow">Рабочие места на одном ядре</div><h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Сегменты используют общую транзакцию, данные и Supply-контур.</h2></div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{workspaces.map((workspace) => { const Icon = workspace.icon; return <Link key={workspace.title} href={workspace.href} className="group"><Card className="h-full border-white/8 bg-[var(--wb-card)] transition-all hover:-translate-y-1 hover:border-white/20 hover:bg-[var(--wb-card-2)]"><CardContent className="p-5"><Icon className="size-5 text-[var(--wb-purple)]" /><h3 className="mt-5 text-base font-semibold text-white">{workspace.title}</h3><p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">{workspace.detail}</p></CardContent></Card></Link>; })}</div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.28fr_0.72fr]">
        <div><div className="mb-4"><div className="wb-eyebrow">Финансовая рамка</div><h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Пороги задают последовательность проверки, а не обещание результата.</h2></div><div className="grid gap-4 md:grid-cols-2">{financialThresholds.map((item) => <MetricCard key={item.id} label={item.label} value={item.gmv} detail={`CM ${item.cm} · ${item.detail}`} accent={item.tone} evidence={item.evidence} />)}</div></div>
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="flex h-full flex-col p-6 md:p-7"><CircleDollarSign className="size-5 text-[var(--wb-teal)]" /><h3 className="mt-4 text-xl font-semibold text-white">Инициатива - не финансовое обещание.</h3><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">Каждая ставка получает baseline, диапазон сдвига драйвера, overlap group и квартальный путь. Эффекты инициатив с общим драйвером не складываются.</p><div className="mt-6 rounded-xl border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/7 p-4"><p className="text-xs font-medium text-[var(--wb-purple)]">Fast Wins → повторяемость → новые опции</p><p className="mt-2 text-sm leading-6 text-white/85">UGC, creator reinvestment, атрибуционные сервисы и будущие продукты остаются вне base plan до подтверждения спроса и unit-экономики.</p></div><Button variant="outline" className="mt-auto border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white" asChild><Link href="/roadmap">Открыть инициативы<ArrowRight className="size-4" /></Link></Button></CardContent></Card>
      </section>

      <section className="rounded-2xl border border-white/8 bg-white/[0.025] p-6 md:p-8"><div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center"><div><div className="wb-eyebrow">Режим защиты</div><h2 className="mt-2 text-xl font-semibold text-white">Девять основных экранов и приложения с источниками, определениями и инициативными карточками.</h2><p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">Основной narrative показывает выбор, экономическую логику, условия роста и решения. Детальные расчёты и источники открываются по запросу.</p></div><Button className="bg-[var(--wb-purple)] text-white hover:bg-[var(--wb-purple)]/90" asChild><Link href="/present?slide=1">Открыть защиту<ArrowRight className="size-4" /></Link></Button></div></section>
    </div>
  );
}
