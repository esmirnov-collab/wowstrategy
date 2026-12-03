import {
  directionEconomics,
  financialMetricContracts,
  financialThresholds,
  currentFunnel,
  networkPortfolio,
  scenarioSensitivity,
} from "../src/content/finance";
import { evidenceRegistry } from "../src/content/evidence-registry";
import { initiatives } from "../src/content/initiatives";
import { metricEdges, metricNodes } from "../src/content/metrics";
import { navigation } from "../src/content/navigation";
import { presentationSlides } from "../src/content/presentation";
import { presentationNotes } from "../src/content/presentation-notes";
import { directionViews } from "../src/content/strategy-pages";
import { historicalPlatformPnl, historicalPlatformPnlSourceId } from "../src/content/historical-platform-pnl";
import {
  directionEconomicsSchema,
  evidenceRecordSchema,
  financialMetricContractSchema,
  financialThresholdSchema,
  funnelStepSchema,
  initiativeSchema,
  metricEdgeSchema,
  metricNodeSchema,
  navigationItemSchema,
  networkPortfolioSchema,
  presentationSlideSchema,
  presentationNoteSchema,
  quarterSchema,
} from "../src/lib/content-schemas";
import { z } from "zod";

const errors: string[] = [];

function parse<T>(label: string, schema: z.ZodType<T>, value: unknown): T | undefined {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  for (const issue of result.error.issues) {
    const path = issue.path.length ? `.${issue.path.join(".")}` : "";
    errors.push(`${label}${path}: ${issue.message}`);
  }
  return undefined;
}

function unique(label: string, values: string[]) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) errors.push(`${label}: дублируется «${value}».`);
    seen.add(value);
  }
}

function verifySourceReferences(
  label: string,
  records: Array<{ id?: string; name?: string; network?: string; sourceId: string }>,
  sourceIds: Set<string>
) {
  for (const record of records) {
    if (!sourceIds.has(record.sourceId)) {
      errors.push(`${label}: sourceId «${record.sourceId}» не найден в evidenceRegistry.`);
    }
  }
}

const thresholds = parse("financialThresholds", z.array(financialThresholdSchema), financialThresholds);
const financialContracts = parse("financialMetricContracts", z.array(financialMetricContractSchema).min(1), financialMetricContracts);
const economics = parse("directionEconomics", z.array(directionEconomicsSchema), directionEconomics);
const funnel = parse("currentFunnel", z.array(funnelStepSchema).min(1), currentFunnel);
const networks = parse("networkPortfolio", z.array(networkPortfolioSchema).min(1), networkPortfolio);
const registry = parse("evidenceRegistry", z.array(evidenceRecordSchema).min(1), evidenceRegistry);
const nodes = parse("metricNodes", z.array(metricNodeSchema).min(1), metricNodes);
const edges = parse("metricEdges", z.array(metricEdgeSchema), metricEdges);
const initiativeRecords = parse("initiatives", z.array(initiativeSchema).min(1), initiatives);
const sensitivities = parse("scenarioSensitivity", z.array(z.object({ quarter: quarterSchema, activeHypotheses: z.number().int().nonnegative(), fillRate: z.string().min(1), retention: z.string().min(1), cmRate: z.string().min(1), gmv: z.string().min(1), cm: z.string().min(1), versusLevel1: z.string().min(1), sourceId: z.string().min(1) })).length(4), scenarioSensitivity);
const slides = parse("presentationSlides", z.array(presentationSlideSchema).min(1), presentationSlides);
const notes = parse("presentationNotes", z.array(presentationNoteSchema).min(1), presentationNotes);
const nav = parse("navigation", z.array(navigationItemSchema).min(1), navigation);

if (thresholds) {
  unique("financialThresholds.id", thresholds.map((item) => item.id));
  for (const item of thresholds) {
    if (item.cmValue > item.gmvValue) errors.push(`financialThresholds.${item.id}: CM не может превышать GMV.`);
  }
  const target = thresholds.find((item) => item.id === "target");
  if (!target) {
    errors.push("financialThresholds: отсутствует top-down ориентир 2027.");
  } else {
    if (target.evidence !== "Допущение") errors.push("financialThresholds.target: top-down ориентир должен оставаться допущением до сверки с run-rate и unit-экономикой.");
    if (!target.detail.includes("не сумма инициатив")) errors.push("financialThresholds.target: нельзя представлять top-down ориентир как сумму инициатив.");
  }
}

if (financialContracts) {
  const requiredFinancialContractIds = ["gross-bookings", "gmv", "take-rate", "gp", "adjusted-gp", "cm", "cm-rate"] as const;
  unique("financialMetricContracts.id", financialContracts.map((item) => item.id));
  const contractIds = new Set(financialContracts.map((item) => item.id));
  for (const id of requiredFinancialContractIds) {
    if (!contractIds.has(id)) errors.push(`financialMetricContracts: обязательный слой «${id}» отсутствует.`);
  }
  const adjustedGp = financialContracts.find((item) => item.id === "adjusted-gp");
  if (adjustedGp?.status !== "Требует утверждения финансов") {
    errors.push("financialMetricContracts.adjusted-gp: до согласования каталога корректировок должен иметь статус «Требует утверждения финансов».");
  }
  const grossBookings = financialContracts.find((item) => item.id === "gross-bookings");
  if (!grossBookings || !grossBookings.definition.includes("top-ups") || !grossBookings.formula.includes("top-ups")) {
    errors.push("financialMetricContracts.gross-bookings: Gross Bookings должен быть определён как сумма top-ups за период.");
  }
  const gmv = financialContracts.find((item) => item.id === "gmv");
  if (!gmv) {
    errors.push("financialMetricContracts: обязательный слой «gmv» отсутствует.");
  } else {
    if (!gmv.formula.includes("direct") || !gmv.formula.includes("агентства")) {
      errors.push("financialMetricContracts.gmv: base scope должен явно включать direct и агентства.");
    }
    if (/managed/i.test(gmv.formula) || !/managed/i.test(gmv.notSubstituteFor)) {
      errors.push("financialMetricContracts.gmv: managed-направления не должны входить в GMV Platform и должны быть явно исключены.");
    }
  }
}

if (economics) {
  unique("directionEconomics.id", economics.map((item) => item.id));
  const ugc = economics.find((item) => item.id === "ugc");
  if (!ugc) {
    errors.push("directionEconomics: отсутствует отдельный UGC pilot scope.");
  } else if (ugc.gmv !== "Не входит в base" || ugc.evidence !== "Пилот") {
    errors.push("directionEconomics.ugc: до доказательства unit-экономики UGC должен иметь pilot-статус и нулевой вклад в base plan.");
  }
}
if (funnel) unique("currentFunnel.name", funnel.map((item) => item.name));
if (networks) {
  unique("networkPortfolio.network", networks.map((item) => item.network));
  for (const item of networks) {
    if (item.gp > item.gmv) errors.push(`networkPortfolio.${item.network}: GP не может превышать GMV.`);
  }
}

if (registry) unique("evidenceRegistry.id", registry.map((item) => item.id));

if (nodes) {
  unique("metricNodes.id", nodes.map((item) => item.id));
  const nodeIds = new Set(nodes.map((item) => item.id));
  if (edges) {
    for (const [source, target] of edges) {
      if (!nodeIds.has(source)) errors.push(`metricEdges: источник «${source}» не существует.`);
      if (!nodeIds.has(target)) errors.push(`metricEdges: цель «${target}» не существует.`);
      if (source === target) errors.push(`metricEdges: узел «${source}» не может ссылаться сам на себя.`);
    }
  }
  if (initiativeRecords) {
    for (const initiative of initiativeRecords) {
      if (!nodeIds.has(initiative.primaryMetricId)) {
        errors.push(`initiatives.${initiative.id}: primaryMetricId «${initiative.primaryMetricId}» не существует в metricNodes.`);
      }
    }
  }
}

if (initiativeRecords) {
  unique("initiatives.id", initiativeRecords.map((item) => item.id));
  const initiativeIds = new Set(initiativeRecords.map((item) => item.id));
  for (const initiative of initiativeRecords) {
    for (const id of initiative.overlap.overlapsWith) {
      if (!initiativeIds.has(id)) errors.push(`initiatives.${initiative.id}: overlap «${id}» не существует.`);
      if (id === initiative.id) errors.push(`initiatives.${initiative.id}: инициатива не может пересекаться сама с собой.`);
    }
  }
}
if (sensitivities) unique("scenarioSensitivity.quarter", sensitivities.map((item) => item.quarter));
if (slides) unique("presentationSlides.id", slides.map((item) => item.id));
if (notes) unique("presentationNotes.slideId", notes.map((item) => item.slideId));
if (slides && notes) {
  const slideIds = new Set(slides.map((item) => item.id));
  const noteSlideIds = new Set(notes.map((item) => item.slideId));
  for (const slideId of slideIds) if (!noteSlideIds.has(slideId)) errors.push(`presentationNotes: для экрана «${slideId}» нет заметки спикера.`);
  for (const note of notes) if (!slideIds.has(note.slideId)) errors.push(`presentationNotes: slideId «${note.slideId}» не найден в presentationSlides.`);

  const requiredSlideOrder = ["choice", "transition", "q1-step-2", "initiatives", "retention-detail", "first-deposit-detail", "platform", "segments", "economics-architecture", "readiness", "drivers", "decisions"];
  if (slides.length !== requiredSlideOrder.length || slides.some((slide, index) => slide.id !== requiredSlideOrder[index])) {
    errors.push("presentationSlides: защита должна сохранять согласованный порядок с тремя последовательными детализациями Q1-драйверов.");
  }

  const transition = slides.find((slide) => slide.id === "transition");
  if (!transition || !transition.statement.includes("Fill Rate") || !transition.statement.includes("Retention/LT") || !transition.statement.includes("CR")) {
    errors.push("presentationSlides.transition: тактическая Q1-модель должна явно ограничиваться Fill Rate, Retention/LT и CR первого депозита.");
  }
  const economicsArchitecture = slides.find((slide) => slide.id === "economics-architecture");
  if (!economicsArchitecture || !economicsArchitecture.title.includes("не от суммы инициатив") || !economicsArchitecture.statement.includes("UGC в base plan равен нулю")) {
    errors.push("presentationSlides.economics-architecture: top-down логика и нулевой UGC в base plan должны быть явно зафиксированы.");
  }
  const readiness = slides.find((slide) => slide.id === "readiness");
  if (!readiness || !readiness.title.includes("не по календарю") || !readiness.statement.includes("Supply/data readiness")) {
    errors.push("presentationSlides.readiness: масштабирование Demand должно зависеть от gates готовности Platform.");
  }
  const initiativesSlide = slides.find((slide) => slide.id === "initiatives");
  if (!initiativesSlide || !initiativesSlide.statement.includes("не является финансовым обещанием") || !initiativesSlide.statement.includes("не складывается")) {
    errors.push("presentationSlides.initiatives: диапазоны инициатив нельзя представлять как суммируемый финансовый эффект.");
  }
}
if (nav) {
  unique("navigation.href", nav.map((item) => item.href));
  unique("navigation.short", nav.map((item) => item.short));
}

const sourceIds = new Set(registry?.map((item) => item.id) ?? []);
if (!sourceIds.has(historicalPlatformPnlSourceId)) errors.push(`historicalPlatformPnl: sourceId «${historicalPlatformPnlSourceId}» не найден в evidenceRegistry.`);
if (historicalPlatformPnl.length !== 4 || historicalPlatformPnl.map((item) => item.month).join(",") !== "Июнь,Июль,Август,Сентябрь") {
  errors.push("historicalPlatformPnl: ожидается полный исторический ряд Platform за июнь–сентябрь 2026.");
}
if (thresholds) verifySourceReferences("financialThresholds", thresholds, sourceIds);
if (financialContracts) verifySourceReferences("financialMetricContracts", financialContracts, sourceIds);
if (economics) verifySourceReferences("directionEconomics", economics, sourceIds);
if (networks) verifySourceReferences("networkPortfolio", networks, sourceIds);
if (nodes) verifySourceReferences("metricNodes", nodes, sourceIds);
if (initiativeRecords) verifySourceReferences("initiatives", initiativeRecords, sourceIds);
if (sensitivities) verifySourceReferences("scenarioSensitivity", sensitivities, sourceIds);
if (notes) {
  for (const note of notes) {
    for (const sourceId of note.sourceIds) {
      if (!sourceIds.has(sourceId)) errors.push(`presentationNotes.${note.slideId}: sourceId «${sourceId}» не найден в evidenceRegistry.`);
    }
  }
}

if (slides && nav) {
  const knownRoutes = new Set(["/", ...nav.map((item) => item.href)]);
  for (const slide of slides) {
    if (!knownRoutes.has(slide.href)) errors.push(`presentationSlides.${slide.id}: маршрут «${slide.href}» не найден в navigation.`);
  }
}

if (economics) {
  const economyIds = new Set(economics.map((item) => item.id));
  for (const view of directionViews) {
    for (const economicsId of view.economicsIds) {
      if (!economyIds.has(economicsId)) errors.push(`directionViews.${view.id}: economicsId «${economicsId}» не найден.`);
    }
  }
}

if (errors.length) {
  console.error("\nКонтент не прошёл проверку:\n");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("✓ Content validation passed");
  console.log(`  ${thresholds?.length ?? 0} финансовых порогов · ${financialContracts?.length ?? 0} финансовых определений · ${nodes?.length ?? 0} метрик · ${initiativeRecords?.length ?? 0} инициатив`);
  console.log(`  ${networks?.length ?? 0} сетей · ${registry?.length ?? 0} записей evidence registry · ${slides?.length ?? 0} экранов и ${notes?.length ?? 0} заметок защиты`);
}
