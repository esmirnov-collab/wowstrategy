import { CalendarCheck2, ShieldCheck, Vote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { founderDecisions, governanceCadence } from "@/content/strategy-pages";

export default function GovernancePage() {
  return (
    <div className="wb-page-shell space-y-10 pb-14">
      <section>
        <div className="wb-eyebrow"><ShieldCheck className="size-3.5" /> Управление и решения</div>
        <h1 className="wb-page-title mt-3 max-w-5xl">Стратегия работает, когда у метрики есть ритм проверки и заранее определённое решение по результату.</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--wb-muted)]">Управленческий контур не заменяет продуктовую команду: он предотвращает смешение P&L, подмену факта гипотезой и масштабирование ставок без порога доказательства.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {governanceCadence.map((item) => <Card key={item.cadence} className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-[var(--wb-purple)]/12 text-[var(--wb-purple)]"><CalendarCheck2 className="size-4" /></span><div><p className="text-sm font-semibold text-white">{item.cadence}</p><p className="text-xs text-[var(--wb-muted)]">{item.purpose}</p></div></div><ul className="mt-6 space-y-3 border-t border-white/8 pt-5">{item.artifacts.map((artifact) => <li key={artifact} className="flex gap-2 text-sm leading-5 text-white/85"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--wb-teal)]" />{artifact}</li>)}</ul></CardContent></Card>)}
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.78fr_1.22fr]">
        <Card className="border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/6"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow"><Vote className="size-3.5" /> Логика решения</div><h2 className="mt-2 text-xl font-semibold text-white">Продолжить → скорректировать → остановить</h2><p className="mt-4 text-sm leading-6 text-[var(--wb-muted)]">У инициативы не может быть только «срока». Нужны основная метрика, доказательность, ограничение интерпретации и заранее согласованный порог допуска.</p><div className="mt-6 space-y-3">{[["Продолжить", "Подтверждён сдвиг основной метрики без ухудшения экономики или роста ручного сервиса."], ["Скорректировать", "Сигнал есть, но не выполнен порог, есть пересечение эффектов или недостаточно данных."], ["Остановить", "Не пройдены ворота пилота, CM отрицателен или решение создаёт неоправданную операционную нагрузку."]].map(([title, detail]) => <div key={title} className="rounded-xl border border-white/8 bg-[var(--wb-navy)]/35 p-3"><p className="text-sm font-medium text-white">{title}</p><p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{detail}</p></div>)}</div></CardContent></Card>
        <Card className="border-white/8 bg-[var(--wb-card)]"><CardContent className="p-6 md:p-7"><div className="wb-eyebrow">Решения фаундера</div><h2 className="mt-2 text-xl font-semibold text-white">Что необходимо зафиксировать в стратегической рамке</h2><ol className="mt-6 grid gap-4">{founderDecisions.map((decision, index) => <li key={decision} className="grid grid-cols-[30px_1fr] gap-3 border-b border-white/8 pb-4 last:border-0 last:pb-0"><span className="font-mono text-xs text-[var(--wb-purple)]">0{index + 1}</span><p className="text-sm leading-6 text-white/85">{decision}</p></li>)}</ol></CardContent></Card>
      </section>
    </div>
  );
}
