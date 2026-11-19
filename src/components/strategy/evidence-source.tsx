import { Database } from "lucide-react";
import { evidenceRegistry } from "@/content/evidence-registry";

export function EvidenceSource({ sourceId, compact = false }: { sourceId: string; compact?: boolean }) {
  const record = evidenceRegistry.find((item) => item.id === sourceId);
  if (!record) return null;

  if (compact) {
    return <span className="font-mono text-[10px] text-[var(--wb-muted)]">{record.period}</span>;
  }

  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
      <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase"><Database className="size-3 text-[var(--wb-teal)]" />Источник и период</div>
      <p className="mt-2 text-xs font-medium text-white">{record.period}</p>
      <p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{record.source}</p>
    </div>
  );
}
