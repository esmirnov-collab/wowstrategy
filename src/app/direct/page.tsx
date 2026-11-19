import { Gauge, Info, TrendingDown } from "lucide-react";
import { FunnelChart } from "@/components/charts/funnel-chart";
import { CancellationChart } from "@/components/charts/cancellation-chart";
import { FactGrid } from "@/components/strategy/fact-grid";
import { InitiativeExplorer } from "@/components/strategy/initiative-explorer";
import { Card, CardContent } from "@/components/ui/card";
import { initiatives } from "@/content/initiatives";
import { directDiagnosticNarrative, directFacts, directProductContours } from "@/content/strategy-pages";

export default function DirectPage() {
  const directInitiatives = initiatives.filter((item) => item.direction === "direct");

  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><Gauge className="size-3.5" /> Прямой self-service</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">Сначала превратить уже созданный спрос в опубликованный GMV и успешный первый пост.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Рост не должен строиться на переводе неуспешного self-service в managed. Первая задача Platform — убрать потери между намерением клиента, депозитом, заявкой и публикацией.</p>
      </section>

      <FactGrid facts={directFacts} dense />

      <section className="grid gap-5 xl:grid-cols-2">
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow">Активация · октябрь 2026</div><h2 className="mt-2 text-xl font-semibold text-white">{directDiagnosticNarrative.activation.title}</h2><p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">{directDiagnosticNarrative.activation.description}</p><div className="mt-7"><FunnelChart /></div></CardContent></Card>
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow"><TrendingDown className="size-3.5" /> Исполнение · октябрь 2026</div><h2 className="mt-2 text-xl font-semibold text-white">{directDiagnosticNarrative.execution.title}</h2><p className="mt-2 text-sm leading-6 text-[var(--wb-muted)]">{directDiagnosticNarrative.execution.description}</p><div className="mt-7"><CancellationChart /></div></CardContent></Card>
      </section>

      <section>
        <div className="wb-eyebrow">Продуктовый контур</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Не больше трафика любой ценой, а меньше неопределённости на пути кампании</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {directProductContours.map((item) => <Card key={item.title} className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6"><span className={`block h-1 w-10 rounded-full ${item.tone === "teal" ? "bg-[var(--wb-teal)]" : item.tone === "purple" ? "bg-[var(--wb-purple)]" : "bg-[var(--wb-orange)]"}`} /><h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">{item.description}</p><p className="mt-5 border-t border-white/8 pt-4 text-xs font-medium text-white/85">{item.metric}</p></CardContent></Card>)}
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/8 p-4 text-sm leading-6 text-[var(--wb-muted)]"><Info className="mt-0.5 size-4 shrink-0 text-[var(--wb-purple)]" /><p><span className="font-medium text-white">Retention требует двух срезов.</span> Activity Retention показывает повторный GMV; Cash Retention — новый депозит. Churn раскрывается причинами, а частота РК на клиента остаётся результатом, который нужно исследовать, а не разлагать на неподтверждённые множители.</p></div>

      <InitiativeExplorer initiatives={directInitiatives} title="Прямой self-service: инициативы без подмены продукта ручным сервисом" />
    </div>
  );
}
