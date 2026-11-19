"use client";

import { currentFunnel } from "@/content/finance";

export function FunnelChart() {
  const max = currentFunnel[0].value;
  return (
    <div className="space-y-3">
      {currentFunnel.map((item, index) => {
        const width = Math.max(18, (item.value / max) * 100);
        return (
          <div key={item.name} className="grid grid-cols-[108px_1fr_56px] items-center gap-3">
            <div className="text-xs text-[var(--wb-muted)]"><span className="mr-2 font-mono text-[10px] text-white/35">0{index + 1}</span>{item.name}</div>
            <div className="relative h-8 overflow-hidden rounded-lg bg-white/[0.045]">
              <div className="absolute inset-y-0 left-0 rounded-lg transition-all" style={{ width: `${width}%`, backgroundColor: item.color }} />
              <span className="absolute inset-y-0 left-3 flex items-center font-mono text-xs font-semibold text-[var(--wb-navy)]" style={{ color: width < 28 ? "#F3F7FB" : "#0A1220" }}>{item.label}</span>
            </div>
            <div className="text-right font-mono text-xs text-[var(--wb-muted)]">{item.conversion}</div>
          </div>
        );
      })}
    </div>
  );
}
