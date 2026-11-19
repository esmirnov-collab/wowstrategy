import { cancellationContext, cancellationReasons } from "@/content/strategy-pages";

export function CancellationChart() {
  const total = cancellationReasons.reduce((sum, item) => sum + item.value, 0);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3"><p className="text-sm font-medium text-white">{total.toLocaleString("ru-RU")} отмен в {cancellationContext.period}</p><p className="font-mono text-xs text-[var(--wb-muted)]">100%</p></div>
      <div className="flex h-4 overflow-hidden rounded-full bg-white/5">
        {cancellationReasons.map((item) => <div key={item.label} style={{ width: `${(item.value / total) * 100}%`, backgroundColor: item.color }} />)}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {cancellationReasons.map((item) => (
          <div key={item.label} className="rounded-xl border border-white/7 bg-white/[0.025] p-3">
            <div className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ backgroundColor: item.color }} /><p className="text-xs text-[var(--wb-muted)]">{item.label}</p></div>
            <p className="mt-2 font-mono text-lg font-semibold text-white">{item.value}</p>
            <p className="text-xs text-[var(--wb-muted)]">{item.share} отмен</p>
          </div>
        ))}
      </div>
    </div>
  );
}
