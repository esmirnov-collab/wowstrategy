import { z } from "zod";

export const evidenceSchema = z.enum(["Факт", "Расчёт", "Допущение", "Пилот"]);
export const quarterSchema = z.enum(["Q1", "Q2", "Q3", "Q4"]);

export const financialThresholdSchema = z.object({
  id: z.string().min(1),
  sourceId: z.string().min(1),
  label: z.string().min(1),
  gmv: z.string().min(1),
  gmvValue: z.number().nonnegative(),
  cm: z.string().min(1),
  cmValue: z.number().nonnegative(),
  detail: z.string().min(1),
  tone: z.enum(["muted", "teal", "purple", "orange"]),
  evidence: evidenceSchema,
});

export const financialMetricContractSchema = z.object({
  id: z.enum(["gross-bookings", "gmv", "take-rate", "gp", "adjusted-gp", "cm", "cm-rate"]),
  layer: z.string().min(1),
  label: z.string().min(1),
  definition: z.string().min(1),
  formula: z.string().min(1),
  recognition: z.string().min(1),
  managementUse: z.string().min(1),
  notSubstituteFor: z.string().min(1),
  status: z.enum(["Согласовано для MVP", "Требует утверждения финансов"]),
  sourceId: z.string().min(1),
  evidence: evidenceSchema,
});

export const directionEconomicsSchema = z.object({
  id: z.string().min(1),
  sourceId: z.string().min(1),
  name: z.string().min(1),
  units: z.string().min(1),
  gmv: z.string().min(1),
  cmRate: z.string().min(1),
  cm: z.string().min(1),
  role: z.string().min(1),
  color: z.enum(["teal", "purple", "orange"]),
  evidence: evidenceSchema,
});

export const funnelStepSchema = z.object({
  name: z.string().min(1),
  value: z.number().nonnegative(),
  label: z.string().min(1),
  conversion: z.string().min(1),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
});

export const networkPortfolioSchema = z.object({
  network: z.string().min(1),
  sourceId: z.string().min(1),
  placements: z.number().int().nonnegative(),
  gmv: z.number().nonnegative(),
  gp: z.number().nonnegative(),
  margin: z.number().min(0).max(100),
  avgCheck: z.number().nonnegative(),
  status: z.string().min(1),
  focus: z.string().min(1),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
});

export const metricNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  caption: z.string().min(1),
  current: z.string().optional(),
  target: z.string().optional(),
  group: z.enum(["finance", "demand", "execution", "retention", "supply", "monetization"]),
  evidence: evidenceSchema,
  sourceId: z.string().min(1),
  definition: z.string().min(1),
  formula: z.string().optional(),
  initiatives: z.array(z.string().min(1)),
  risks: z.array(z.string().min(1)),
});

export const metricEdgeSchema = z.tuple([z.string().min(1), z.string().min(1)]);

export const initiativeImpactSchema = z.object({
  metric: z.string().min(1),
  range: z.string().min(1),
  basis: z.string().min(1),
});

export const initiativeOverlapSchema = z.object({
  driverGroup: z.string().min(1),
  overlapsWith: z.array(z.string().min(1)),
  rule: z.string().min(1),
});

export const quarterlyPathSchema = z.object({
  Q1: z.string().min(1),
  Q2: z.string().min(1),
  Q3: z.string().min(1),
  Q4: z.string().min(1),
});

export const initiativeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  direction: z.enum(["direct", "agency", "ugc", "supply", "data", "commercial", "shared"]),
  primaryMetric: z.string().min(1),
  primaryMetricId: z.string().min(1),
  secondaryMetrics: z.array(z.string().min(1)).min(1),
  quarter: quarterSchema,
  status: z.enum(["Сейчас", "Далее", "После доказательства"]),
  evidence: evidenceSchema,
  sourceId: z.string().min(1),
  threshold: z.string().min(1),
  description: z.string().min(1),
  potentialImpact: initiativeImpactSchema,
  overlap: initiativeOverlapSchema,
  quarterlyPath: quarterlyPathSchema,
});

export const evidenceRecordSchema = z.object({
  id: z.string().min(1),
  area: z.enum(["Финансы", "Direct", "Агентства", "Supply", "UGC", "Данные", "Коммерческие модели", "Управление"]),
  evidence: evidenceSchema,
  period: z.string().min(1),
  source: z.string().min(1),
  coverage: z.string().min(1),
  note: z.string().min(1),
  sourceUrl: z.string().url().optional(),
  sourceRange: z.string().min(1).optional(),
});

export const presentationSlideSchema = z.object({
  id: z.string().min(1),
  kicker: z.string().min(1),
  title: z.string().min(1),
  statement: z.string().min(1),
  points: z.array(z.string().min(1)).min(1),
  href: z.string().startsWith("/"),
  detailLabel: z.string().min(1),
  accent: z.enum(["teal", "purple", "orange"]),
});

export const presentationNoteSchema = z.object({
  slideId: z.string().min(1),
  talkTrack: z.string().min(1),
  founderQuestion: z.string().min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
});

export const navigationItemSchema = z.object({
  href: z.string().startsWith("/"),
  label: z.string().min(1),
  short: z.string().min(1),
});
