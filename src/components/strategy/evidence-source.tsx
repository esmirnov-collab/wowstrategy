import { Database, ExternalLink } from "lucide-react";
import { evidenceRegistry } from "@/content/evidence-registry";

export function EvidenceSource({ sourceId, compact = false }: { sourceId: string; compact?: boolean }) {
  const record = evidenceRegistry.find((item) => item.id === sourceId);
  if (!record) return null;

  if (compact) return <span className="font-mono text-[10px] text-[var(--wb-muted)]">{record.period}</span>;

  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
      <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase"><Database className="size-3 text-[var(--wb-teal)]" />Источник и период</div>
      <p className="mt-2 text-xs font-medium text-white">{record.period}</p>
      {record.sourceUrl ? <a href={record.sourceUrl} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs leading-5 text-[var(--wb-teal)] transition-colors hover:text-white">{record.source}<ExternalLink className="size-3" /></a> : <p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{record.source}</p>}
      {record.sourceRange && <p className="mt-1 font-mono text-[10px] text-white/45">{record.sourceRange}</p>}
    </div>
  );
}
