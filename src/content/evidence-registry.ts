import type { Evidence } from "./finance";

export type EvidenceRecord = {
  id: string;
  area: "Финансы" | "Direct" | "Агентства" | "Supply" | "UGC" | "Данные" | "Коммерческие модели" | "Управление";
  evidence: Evidence;
  period: string;
  source: string;
  coverage: string;
  note: string;
};

/**
 * Реестр показывает происхождение ключевых чисел и управленческих предпосылок.
 * Это не внешний data warehouse: ссылки ведут на согласованные внутренние срезы
 * и модель, из которой собран MVP. При подключении DWH `source` заменяется на
 * конкретный dataset / view, а идентификатор записи сохраняется.
 */
export const evidenceRegistry: EvidenceRecord[] = [
  {
    id: "finance-current-2026",
    area: "Финансы",
    evidence: "Факт",
    period: "Октябрь–ноябрь 2026",
    source: "Внутренний финансовый срез Platform",
    coverage: "Текущий рабочий коридор GMV и CM",
    note: "Учитывать эффект дожига холдов; депозит не равен GMV.",
  },
  {
    id: "threshold-level-1",
    area: "Финансы",
    evidence: "Расчёт",
    period: "Месячная модель 2027",
    source: "Согласованная модель прямого OPEX Platform",
    coverage: "ТБУ Уровня 1: GMV и CM",
    note: "Порог покрытия прямого OPEX Platform без managed-направлений.",
  },
  {
    id: "platform-run-rate-2027",
    area: "Финансы",
    evidence: "Допущение",
    period: "Целевой выходной темп 2027",
    source: "Рабочая стратегическая модель",
    coverage: "Direct, агентства и CM Platform",
    note: "Проверяется через драйверы Fill Rate, Retention, Supply и cost-to-serve.",
  },
  {
    id: "threshold-level-2",
    area: "Финансы",
    evidence: "Расчёт",
    period: "Месячная модель 2027",
    source: "Модель полной аллокации разработки",
    coverage: "ТБУ Уровня 2: GMV и CM",
    note: "Не использовать как краткосрочное обещание без обновления аллокации.",
  },
  {
    id: "direct-oct-2026",
    area: "Direct",
    evidence: "Факт",
    period: "Октябрь 2026",
    source: "Внутренняя воронка и журнал заявок Platform",
    coverage: "Fill Rate, заявки, отмены, депозиты и первый GMV",
    note: "Причины отмен интерпретируются раздельно; GMV признаётся при публикации.",
  },
  {
    id: "retention-2026",
    area: "Direct",
    evidence: "Факт",
    period: "2026, рабочая оценка",
    source: "Внутренний когортный срез Platform",
    coverage: "Activity Retention, churn и расчётный LT",
    note: "Cash Retention не подменяется дожигом старого баланса.",
  },
  {
    id: "agency-model-2027",
    area: "Агентства",
    evidence: "Допущение",
    period: "Целевой выходной темп 2027",
    source: "Рабочая стратегическая модель",
    coverage: "Активные агентства, GMV и CM% агентств",
    note: "Рост допустим только при контроле cost-to-serve и повторяемом workflow.",
  },
  {
    id: "portfolio-6m-2026",
    area: "Supply",
    evidence: "Факт",
    period: "Шесть месяцев Platform",
    source: "Внутренний портфель размещений",
    coverage: "Direct self-service + агентства по соцсетям",
    note: "Full Service и managed UGC исключены.",
  },
  {
    id: "ugc-pilot-framework",
    area: "UGC",
    evidence: "Пилот",
    period: "2027, до решения о масштабировании",
    source: "Пилотный framework Platform",
    coverage: "Ликвидность, права, выполнение, отмены, CM заказа",
    note: "Базовый вклад UGC в Platform P&L равен нулю до доказательства экономики.",
  },
  {
    id: "data-contract-2026",
    area: "Данные",
    evidence: "Факт",
    period: "MVP 2026",
    source: "Согласованные определения стратегического портала",
    coverage: "Сегменты, статусы, причины отмен и evidence levels",
    note: "Требует последующей реализации в DWH и runtime-валидации входных данных.",
  },
  {
    id: "commercial-pilots-2027",
    area: "Коммерческие модели",
    evidence: "Пилот",
    period: "2027",
    source: "Коммерческий framework Platform",
    coverage: "CPV, CPA, RevShare и reinvestment",
    note: "CPP остаётся основной моделью; остальные не включаются в base P&L автоматически.",
  },
  {
    id: "governance-model-2027",
    area: "Управление",
    evidence: "Допущение",
    period: "2027",
    source: "Квартальная стратегическая программа",
    coverage: "Metric contracts, cadence и пороги решений",
    note: "Не является детальным execution backlog или бюджетом.",
  },
];
