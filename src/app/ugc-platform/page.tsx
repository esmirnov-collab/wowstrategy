import { Layers3, LockKeyhole } from "lucide-react";
import { FactGrid } from "@/components/strategy/fact-grid";
import { InitiativeExplorer } from "@/components/strategy/initiative-explorer";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { Card, CardContent } from "@/components/ui/card";
import { initiatives } from "@/content/initiatives";
import { ugcFacts, ugcGates } from "@/content/strategy-pages";

export default function UgcPlatformPage() {
  const ugcInitiatives = initiatives.filter((item) => item.direction === "ugc");

  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><Layers3 className="size-3.5" /> UGC на платформе</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">UGC - обязательный проверяемый upside, но не базовый источник GMV до подтверждения экономики заказа.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Пилот относится к marketplace-модели: покупатель находит исполнителя, оформляет бриф, фиксирует права, принимает результат и оценивает качество в продукте. Managed UGC остаётся за рамками Platform strategy.</p>
      </section>

      <FactGrid facts={ugcFacts} />

      <section>
        <div className="wb-eyebrow"><LockKeyhole className="size-3.5" /> Ворота пилота</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Каждое следующее решение открывается только после предыдущего доказательства</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-4">
          {ugcGates.map((gate, index) => <Card key={gate.stage} className="relative border-white/8 bg-[var(--wb-card)]"><CardContent className="p-5"><span className="absolute -top-3 left-5 grid size-6 place-items-center rounded-full border border-[var(--wb-orange)]/30 bg-[var(--wb-navy)] font-mono text-[10px] text-[var(--wb-orange)]">{index + 1}</span><h3 className="mt-2 text-base font-semibold text-white">{gate.stage}</h3><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">{gate.check}</p><div className="mt-5 border-t border-white/8 pt-4 text-xs leading-5 text-white/80">{gate.decision}</div></CardContent></Card>)}
        </div>
      </section>

      <Card className="border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/6"><CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-start md:justify-between"><div><div className="flex items-center gap-2"><h2 className="text-lg font-semibold text-white">Финансовое правило UGC</h2><EvidenceBadge evidence="Пилот" /></div><p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--wb-muted)]">Ни GMV, ни CM UGC-пилота не добавляются к базовому Platform P&L, пока не измерены Take Rate, CAC спроса и Supply, модерация, права, отмены, поддержка и time-to-fill.</p></div><span className="whitespace-nowrap rounded-lg border border-[var(--wb-orange)]/25 bg-[var(--wb-orange)]/10 px-3 py-2 font-mono text-sm text-[var(--wb-orange)]">base = 0</span></CardContent></Card>

      <InitiativeExplorer initiatives={ugcInitiatives} title="UGC: сначала проверить, затем масштабировать" />
    </div>
  );
}
