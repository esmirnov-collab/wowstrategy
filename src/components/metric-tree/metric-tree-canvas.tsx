"use client";

import "@xyflow/react/dist/style.css";

import { useEffect, useState } from "react";
import {
  Background,
  Controls,
  Handle,
  MiniMap,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { AlertTriangle, ChevronRight, Sigma } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { metricEdges, metricNodes, type MetricNodeData } from "@/content/metrics";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { EvidenceSource } from "@/components/strategy/evidence-source";

const groupColors: Record<MetricNodeData["group"], string> = {
  finance: "#36D5C5",
  demand: "#8064FF",
  execution: "#FF6D7B",
  retention: "#FFB35A",
  supply: "#5CA8FF",
  monetization: "#69D688",
};

const positions: Record<string, { x: number; y: number }> = {
  "level-1": { x: 1180, y: 260 },
  cm: { x: 920, y: 260 },
  gp: { x: 660, y: 260 },
  gmv: { x: 400, y: 260 },
  "direct-gmv": { x: 120, y: 120 },
  "agency-gmv": { x: 120, y: 300 },
  "ugc-gmv": { x: 120, y: 480 },
  "gross-bookings": { x: -160, y: 80 },
  "fill-rate": { x: -160, y: 210 },
  "fill-rate-items": { x: -160, y: 370 },
  retention: { x: -160, y: 530 },
  "demand-arpu": { x: -420, y: 30 },
  "unmet-demand": { x: -700, y: 30 },
  "supply-reliability": { x: -420, y: 190 },
  "data-coverage": { x: -700, y: 190 },
  "take-rate": { x: 660, y: 470 },
  "cm-rate": { x: 920, y: 470 },
};

function MetricNode({ data, selected }: NodeProps<Node<MetricNodeData>>) {
  const color = groupColors[data.group];
  return (
    <div className={cn("w-[218px] rounded-xl border bg-[rgba(21,36,60,0.98)] p-3.5 shadow-xl transition-all", selected ? "border-white/30 shadow-[0_0_36px_rgba(128,100,255,0.25)]" : "border-white/10 hover:border-white/20")}>
      <Handle type="target" position={Position.Left} className="!size-2 !border-0 !bg-white/30" />
      <div className="mb-3 flex items-start justify-between gap-2">
        <span className="h-1.5 w-9 rounded-full" style={{ backgroundColor: color }} />
        <span className="text-[9px] font-semibold tracking-[0.13em] text-white/40 uppercase">{data.caption}</span>
      </div>
      <p className="text-sm leading-5 font-semibold text-white">{data.label}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
        <div><span className="block text-white/35">Сейчас</span><span className="font-mono text-white/80">{data.current ?? "-"}</span></div>
        <div><span className="block text-white/35">Цель</span><span className="font-mono text-white/80">{data.target ?? "-"}</span></div>
      </div>
      <Handle type="source" position={Position.Right} className="!size-2 !border-0 !bg-white/30" />
    </div>
  );
}

const nodeTypes = { metric: MetricNode };

export function MetricTreeCanvas() {
  const [selectedId, setSelectedId] = useState("fill-rate");
  const selected = metricNodes.find((node) => node.id === selectedId) ?? metricNodes[0];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const metricId = new URLSearchParams(window.location.search).get("metric");
      if (metricId && metricNodes.some((node) => node.id === metricId)) setSelectedId(metricId);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const selectMetric = (metricId: string) => {
    setSelectedId(metricId);
    const params = new URLSearchParams(window.location.search);
    params.set("metric", metricId);
    window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
  };

  const nodes: Node<MetricNodeData>[] = metricNodes.map((item) => ({
    id: item.id,
    type: "metric",
    position: positions[item.id] ?? { x: 0, y: 0 },
    data: item,
    selected: item.id === selectedId,
  }));

  const edges: Edge[] = metricEdges.map(([source, target]) => ({
    id: `${source}-${target}`,
    source,
    target,
    type: "smoothstep",
    animated: source === "fill-rate" || source === "retention",
    style: { stroke: "rgba(168,184,205,0.45)", strokeWidth: 1.5 },
  }));

  return (
    <div className="grid min-h-[720px] overflow-hidden rounded-2xl border border-white/8 bg-[var(--wb-card)] xl:grid-cols-[1fr_342px]">
      <div className="relative min-h-[620px] border-b border-white/8 xl:border-r xl:border-b-0">
        <div className="absolute top-4 left-4 z-10 rounded-lg border border-white/8 bg-[rgba(10,18,32,0.8)] px-3 py-2 text-xs text-[var(--wb-muted)] backdrop-blur">
          <span className="mr-2 inline-block size-2 rounded-full bg-[var(--wb-teal)]" />Нажмите на узел, чтобы раскрыть детали
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          minZoom={0.3}
          maxZoom={1.4}
          onNodeClick={(_, node) => selectMetric(node.id)}
          nodesDraggable={false}
        >
          <Background color="rgba(168,184,205,0.13)" gap={18} size={1} />
          <Controls showInteractive={false} className="!border-white/10 !bg-[var(--wb-navy)] [&>button]:!border-white/10 [&>button]:!bg-[var(--wb-navy)] [&>button]:!fill-white/70" />
          <MiniMap nodeColor={(node) => groupColors[(node.data as MetricNodeData).group]} maskColor="rgba(10,18,32,0.65)" className="!border-white/10 !bg-[var(--wb-navy)]" />
        </ReactFlow>
      </div>

      <aside className="flex min-h-[620px] flex-col bg-[rgba(10,18,32,0.6)] p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[var(--wb-muted)] uppercase">Metric contract</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">{selected.label}</h3>
          </div>
          <EvidenceBadge evidence={selected.evidence} />
        </div>
        <p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">{selected.definition}</p>

        {selected.formula && (
          <div className="mt-5 rounded-xl border border-[var(--wb-teal)]/15 bg-[var(--wb-teal)]/5 p-3">
            <div className="mb-1 flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-teal)] uppercase"><Sigma className="size-3" />Формула</div>
            <p className="font-mono text-xs leading-5 text-white/90">{selected.formula}</p>
          </div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3"><p className="text-[10px] text-white/35 uppercase">Текущий уровень</p><p className="mt-1 font-mono text-xs text-white">{selected.current ?? "-"}</p></div>
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3"><p className="text-[10px] text-white/35 uppercase">Целевой коридор</p><p className="mt-1 font-mono text-xs text-white">{selected.target ?? "-"}</p></div>
        </div>

        <div className="mt-4"><EvidenceSource sourceId={selected.sourceId} /></div>

        <Separator className="my-5 bg-white/8" />
        <div>
          <p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-muted)] uppercase">Связанные инициативы</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selected.initiatives.map((item) => <Badge key={item} variant="outline" className="border-white/10 bg-white/[0.04] text-[11px] text-white/80">{item}</Badge>)}
          </div>
        </div>

        <Separator className="my-5 bg-white/8" />
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-muted)] uppercase"><AlertTriangle className="size-3 text-[var(--wb-orange)]" />Риски интерпретации</p>
          <ul className="mt-3 space-y-2">
            {selected.risks.map((risk) => <li key={risk} className="flex gap-2 text-xs leading-5 text-[var(--wb-muted)]"><ChevronRight className="mt-1 size-3 shrink-0 text-[var(--wb-orange)]" />{risk}</li>)}
          </ul>
        </div>
        <Button variant="outline" className="mt-auto border-white/10 bg-white/[0.03] text-white hover:bg-white/10 hover:text-white">Открыть расчёт в приложениях</Button>
      </aside>
    </div>
  );
}
