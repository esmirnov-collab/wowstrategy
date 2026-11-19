import { BrainCircuit, Database, ShieldCheck } from "lucide-react";
import { InitiativeExplorer } from "@/components/strategy/initiative-explorer";
import { Card, CardContent } from "@/components/ui/card";
import { initiatives } from "@/content/initiatives";
import { dataMaturity } from "@/content/strategy-pages";

export default function DataPage() {
  const dataInitiatives = initiatives.filter((item) => item.direction === "data");

  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><Database className="size-3.5" /> Данные, аналитика и интеллектуальный слой</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">Сначала измеримость и правила, затем бенчмарки и объяснимые рекомендации.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Данные монетизируются прежде всего внутри транзакции: уменьшают неопределённость при выборе, повышают реализацию спроса и делают повтор кампании проще. Это не обещание автономного запуска или гарантированных продаж.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-4">
        {dataMaturity.map((item) => <Card key={item.stage} className="relative overflow-hidden border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6"><p className="font-mono text-xs text-[var(--wb-purple)]">{item.stage}</p><h2 className="mt-4 text-lg font-semibold text-white">{item.title}</h2><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">{item.detail}</p><p className="mt-5 border-t border-white/8 pt-4 text-xs font-medium text-white/80">{item.condition}</p></CardContent></Card>)}
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow"><Database className="size-3.5" /> Data contract</div><h2 className="mt-2 text-xl font-semibold text-white">Каждый показатель хранится вместе с контекстом</h2><div className="mt-6 grid gap-2 sm:grid-cols-2">{["Название и период", "Сегмент, сеть и формат", "Источник и формула", "Уровень доказательности", "Статус сделки", "Причина отмены"].map((item) => <div key={item} className="rounded-lg border border-white/7 bg-white/[0.025] px-3 py-2.5 text-sm text-white/85">{item}</div>)}</div><p className="mt-5 text-sm leading-6 text-[var(--wb-muted)]">Обязательные измерения: new_direct / repeat_direct / agency / ugc_platform, сеть, формат, статус и причина отмены. Без этой рамки сравнение когорт, Supply и коммерческих моделей неустойчиво.</p></CardContent></Card>
        <Card className="border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/6"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow"><BrainCircuit className="size-3.5" /> Интеллектуальный слой</div><h2 className="mt-2 text-xl font-semibold text-white">ИИ — помощник с объяснением, а не чёрный ящик</h2><div className="mt-6 space-y-3">{[
          ["Допустимо", "Похожие каналы, подборки, проверка совместимости ТЗ, поиск по кейсам, аналитическая рекомендация следующего действия."],
          ["Обязательно", "Источник данных, ограничения, уверенность, offline-проверка и ручной override."],
          ["Не является core-обещанием", "Автономный запуск кампании, прогноз продаж до запуска, black-box scoring и причинные выводы без дизайна эксперимента."],
        ].map(([title, detail]) => <div key={title} className="rounded-xl border border-white/8 bg-[var(--wb-navy)]/35 p-4"><p className="text-sm font-medium text-white">{title}</p><p className="mt-1 text-sm leading-6 text-[var(--wb-muted)]">{detail}</p></div>)}</div></CardContent></Card>
      </section>

      <section className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.025] p-5 text-sm leading-6 text-[var(--wb-muted)]"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--wb-teal)]" /><p><span className="font-medium text-white">Принцип доказательности:</span> обычное сравнение малых групп не называется статистически доказательным A/B-тестом. Инициатива показывает, какой факт есть сейчас, что является расчётом, а что требует пилота.</p></section>

      <InitiativeExplorer initiatives={dataInitiatives} title="Данные: фундамент перед интеллектуальными функциями" />
    </div>
  );
}
