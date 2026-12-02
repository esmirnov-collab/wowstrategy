import { Handshake, ShieldCheck } from "lucide-react";
import { FactGrid } from "@/components/strategy/fact-grid";
import { InitiativeExplorer } from "@/components/strategy/initiative-explorer";
import { Card, CardContent } from "@/components/ui/card";
import { initiatives } from "@/content/initiatives";
import { agencyCapabilities, agencyFacts } from "@/content/strategy-pages";

export default function AgenciesPage() {
  const agencyInitiatives = initiatives.filter((item) => item.direction === "agency");

  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><Handshake className="size-3.5" /> Агентская платформа</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">Агентства дают портфельный GMV, если их повторяемая работа проходит через продукт, а не через внутренний аккаунтинг.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Основной ICP - digital- и growth-агентства без отраслевого ограничения. Их ключевая боль - операционная сложность работы с креаторами, клиентскими пространствами и повторными кампаниями.</p>
      </section>

      <FactGrid facts={agencyFacts} />

      <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow">Agency Workspace</div><h2 className="mt-2 text-xl font-semibold text-white">Рабочее место закупщика для портфеля брендов</h2><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">Агентство должно запускать, повторять, документировать и объяснять кампании в одном контуре. Платформа не защищает аккаунт запретом работать с брендом напрямую - она создаёт более удобный и экономически понятный workflow.</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{agencyCapabilities.map((capability, index) => <div key={capability} className="flex gap-3 rounded-xl border border-white/7 bg-white/[0.025] p-3"><span className="font-mono text-xs text-[var(--wb-purple)]">0{index + 1}</span><p className="text-sm leading-5 text-white/85">{capability}</p></div>)}</div></CardContent></Card>
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow"><ShieldCheck className="size-3.5" /> Правило экономики</div><h2 className="mt-2 text-xl font-semibold text-white">GMV агентств - не автоматический маржинальный рост</h2><div className="mt-6 space-y-4">{[
          ["1", "Отдельный CM%", "Агентская маржа и cost-to-serve контролируются отдельно от direct."],
          ["2", "Повторяемый сервис", "Rebate, документы и отчётность не должны создавать постоянную ручную нагрузку."],
          ["3", "Открытый доступ к брендам", "Удержание строится на продукте, экономике и качестве, а не на account protection."],
        ].map(([number, title, detail]) => <div key={number} className="flex gap-4 border-b border-white/8 pb-4 last:border-0 last:pb-0"><span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--wb-purple)]/12 font-mono text-xs text-[var(--wb-purple)]">{number}</span><div><h3 className="text-sm font-medium text-white">{title}</h3><p className="mt-1 text-sm leading-5 text-[var(--wb-muted)]">{detail}</p></div></div>)}</div></CardContent></Card>
      </section>

      <InitiativeExplorer initiatives={agencyInitiatives} title="Агентства: продуктовый контур и защита качества роста" />
    </div>
  );
}
