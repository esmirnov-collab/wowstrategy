import Link from "next/link";
import { ArrowRight, BadgeCheck, CircleDollarSign, CircleGauge, DatabaseZap, GitBranch, Handshake, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { financialThresholds } from "@/content/finance";
import { MetricCard } from "@/components/strategy/metric-card";
import { ThresholdChart } from "@/components/charts/threshold-chart";

const directions = [
  { title: "Прямой self-service", description: "Реализует спрос через надёжный запуск, качественный каталог и повторяемые кампании.", metric: "~10,48 млн ₽ GMV / мес.", icon: CircleGauge, tone: "teal", href: "/direct" },
  { title: "Агентская платформа", description: "Даёт портфельный GMV через workflow агентств без внутреннего аккаунтинга.", metric: "~4,44 млн ₽ GMV / мес.", icon: Handshake, tone: "purple", href: "/agencies" },
  { title: "UGC на платформе", description: "Пилотная marketplace-модель с отдельными порогами ликвидности и CM.", metric: "Upside после пилота", icon: Layers3, tone: "orange", href: "/ugc-platform" },
];

export default function HomePage() {
  return (
    <div className="wb-page-shell space-y-10 pb-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/8 bg-[linear-gradient(120deg,rgba(128,100,255,0.16),rgba(10,18,32,0.2)_42%,rgba(54,213,197,0.08))] px-6 py-8 md:px-10 md:py-11">
        <div className="absolute -top-24 right-0 size-80 rounded-full bg-[var(--wb-purple)]/10 blur-3xl" />
        <div className="relative max-w-4xl">
          <div className="wb-eyebrow"><Sparkles className="size-3.5" /> Platform Strategy 2027</div>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.05em] text-white md:text-5xl md:leading-[1.04]">
            От реализации существующего спроса — к рабочему месту закупщика и открытой платформенной экосистеме.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-[var(--wb-muted)] md:text-lg">
            Стратегия Platform строится вокруг финансовых порогов, unit-экономики и измеримых продуктовых изменений. Managed Full Service и managed UGC не входят в Platform P&L.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button className="bg-[var(--wb-teal)] text-[var(--wb-navy)] hover:bg-[var(--wb-teal)]/90" asChild>
              <Link href="/metric-tree"><GitBranch className="size-4" />Исследовать дерево метрик</Link>
            </Button>
            <Button variant="outline" className="border-white/10 bg-white/[0.04] text-white hover:bg-white/10 hover:text-white" asChild>
              <Link href="/economics">Открыть экономику<ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <div className="wb-eyebrow">Финансовая рамка</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Platform управляется уровнями устойчивости, а не мультипликаторами</h2>
          </div>
          <Badge variant="outline" className="hidden border-white/10 bg-white/[0.03] text-[var(--wb-muted)] md:inline-flex">Все суммы — в месяц</Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {financialThresholds.map((item) => <MetricCard key={item.id} label={item.label} value={item.gmv} detail={`CM ${item.cm} · ${item.detail}`} accent={item.tone} evidence={item.evidence} />)}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <Card className="border-white/8 bg-[var(--wb-card)]">
          <CardContent className="p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="wb-eyebrow">Финансовая траектория</div>
                <h2 className="mt-2 text-xl font-semibold text-white">Пороги GMV: текущий коридор → Уровень 1 → целевой run-rate</h2>
              </div>
              <CircleDollarSign className="size-6 text-[var(--wb-teal)]" />
            </div>
            <ThresholdChart />
          </CardContent>
        </Card>
        <Card className="border-white/8 bg-[var(--wb-card)]">
          <CardContent className="flex h-full flex-col p-6 md:p-7">
            <div className="wb-eyebrow">Правило стратегии</div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">Каждый релиз должен сдвигать узел дерева метрик.</p>
            <p className="mt-4 text-sm leading-6 text-[var(--wb-muted)]">Не включаем в core инициативы, которые не влияют на conversion, Fill Rate, Retention, CM, cost-to-serve или marketplace liquidity.</p>
            <div className="mt-auto rounded-xl border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/8 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--wb-purple)]"><BadgeCheck className="size-4" />Metric contract</div>
              <p className="mt-2 text-sm leading-5 text-white/85">Проблема → инициатива → основная метрика → финансовый эффект → порог решения.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <div className="mb-4">
          <div className="wb-eyebrow">Три направления Platform</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Каждое направление имеет отдельную unit-экономику и продуктовый контур</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {directions.map((direction) => {
            const Icon = direction.icon;
            return (
              <Link key={direction.title} href={direction.href} className="group">
                <Card className="h-full border-white/8 bg-[var(--wb-card)] transition-all duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-[var(--wb-card-2)]">
                  <CardContent className="p-6">
                    <div className={`grid size-11 place-items-center rounded-xl ${direction.tone === "teal" ? "bg-[var(--wb-teal)]/12 text-[var(--wb-teal)]" : direction.tone === "purple" ? "bg-[var(--wb-purple)]/12 text-[var(--wb-purple)]" : "bg-[var(--wb-orange)]/12 text-[var(--wb-orange)]"}`}><Icon className="size-5" /></div>
                    <h3 className="mt-5 text-lg font-semibold text-white">{direction.title}</h3>
                    <p className="mt-2 min-h-14 text-sm leading-6 text-[var(--wb-muted)]">{direction.description}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4"><span className="font-mono text-xs text-white/85">{direction.metric}</span><ArrowRight className="size-4 text-[var(--wb-muted)] transition-transform group-hover:translate-x-1 group-hover:text-white" /></div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6"><DatabaseZap className="size-5 text-[var(--wb-teal)]" /><h3 className="mt-4 text-lg font-semibold text-white">Данные — основа интеллекта</h3><p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">Сначала единые события, Supply-данные и формулы. Затем ранжирование, бенчмарки, рекомендации и помощник.</p></CardContent></Card>
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6"><ShieldCheck className="size-5 text-[var(--wb-orange)]" /><h3 className="mt-4 text-lg font-semibold text-white">Trust layer — часть экономики</h3><p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">Рейтинг, SLA, отзывы, статусы доступности и безопасная сделка должны повышать Fill Rate, а не быть декором каталога.</p></CardContent></Card>
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6"><Sparkles className="size-5 text-[var(--wb-purple)]" /><h3 className="mt-4 text-lg font-semibold text-white">Микрокоманды — способ исполнения</h3><p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">AI-ориентированный цикл разработки ускоряет путь «проблема → релиз → измерение» без роста R&D-бюджета.</p></CardContent></Card>
      </section>

      <section className="rounded-2xl border border-white/8 bg-white/[0.025] p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="wb-eyebrow">Стратегический кабинет</div>
            <h2 className="mt-2 text-xl font-semibold text-white">Все контуры стратегии теперь связаны через централизованные данные, metric contracts и пороги решений.</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">Пройдите линейную защиту в /present или раскройте исходные предпосылки в разделах направлений, Supply, данных и управления.</p>
          </div>
          <Button className="bg-[var(--wb-purple)] text-white hover:bg-[var(--wb-purple)]/90" asChild><Link href="/metric-tree">Открыть интерактивную схему<ArrowRight className="size-4" /></Link></Button>
        </div>
      </section>
    </div>
  );
}
