import { GitBranch, Info } from "lucide-react";
import { MetricTreeCanvas } from "@/components/metric-tree/metric-tree-canvas";

export default function MetricTreePage() {
  return (
    <div className="wb-page-shell pb-12">
      <div className="wb-eyebrow"><GitBranch className="size-3.5" /> Дерево метрик</div>
      <div className="mt-3 flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
        <div>
          <h1 className="wb-page-title max-w-4xl">Platform управляется причинными связями, а не списком функций.</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Нажмите на любой узел: справа откроются формула, текущий уровень, целевой коридор, инициативы и риски интерпретации. Ссылка из карточки инициативы сразу открывает связанную метрику.</p>
        </div>
        <div className="flex max-w-md items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3 text-xs leading-5 text-[var(--wb-muted)]"><Info className="mt-0.5 size-4 shrink-0 text-[var(--wb-teal)]" />В MVP дерево фиксирует логику и metric contracts. Позже узлы смогут получать фактические значения из DWH или выгрузки.</div>
      </div>
      <div className="mt-8">
        <MetricTreeCanvas />
      </div>
    </div>
  );
}
