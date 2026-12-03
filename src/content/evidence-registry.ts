import type { Evidence } from "./finance";

export type EvidenceRecord = {
  id: string;
  area: "Финансы" | "Direct" | "Агентства" | "Supply" | "UGC" | "Данные" | "Коммерческие модели" | "Управление";
  evidence: Evidence;
  period: string;
  source: string;
  coverage: string;
  note: string;
  sourceUrl?: string;
  sourceRange?: string;
};

/**
 * Реестр показывает происхождение ключевых чисел и управленческих предпосылок.
 * Google Sheets - временный source of truth экономики. В портале хранится
 * проверенный content snapshot его contract-вкладки; при переходе на Metabase
 * источник заменяется, а стабильный ID записи сохраняется.
 */
export const evidenceRegistry: EvidenceRecord[] = [
  {
    id: "sheets-portal-economics",
    area: "Финансы",
    evidence: "Факт",
    period: "Снимок 19 ноября 2026; месячные уровни",
    source: "Google Sheets · wow_unit_economics / portal_economics",
    sourceUrl: "https://docs.google.com/spreadsheets/d/10Vq0KRlbYD_YFt9F0PcNmLWFbcTfPmk0z8aldsg27rI/edit",
    sourceRange: "portal_economics!A6:K16",
    coverage: "Текущий коридор, ТБУ-1, top-down ориентир 2027, ТБУ-2 и отдельная sensitivity включённых гипотез",
    note: "Контракт отделяет финансовые ориентиры от run-rate моделирования. Следующий источник - согласованная витрина Metabase с теми же ID и границами scope.",
  },
  {
    id: "sheets-unit-economics",
    area: "Финансы",
    evidence: "Расчёт",
    period: "Модель 2026-2027; снимок 19 ноября 2026",
    source: "Google Sheets · wow_unit_economics / unit_SS",
    sourceUrl: "https://docs.google.com/spreadsheets/d/10Vq0KRlbYD_YFt9F0PcNmLWFbcTfPmk0z8aldsg27rI/edit",
    sourceRange: "unit_SS!A1:U40",
    coverage: "Юниты direct: новые и повторные; агентства; целевой выходной темп по направлениям",
    note: "Используется для разложения top-down ориентира на direct и агентства. Это рабочая модель, не сумма инициатив и не прогноз от backlog.",
  },
  {
    id: "fill-rate-independent-2026",
    area: "Supply",
    evidence: "Факт",
    period: "Доступная зрелая independent-когорта 2026; переразметка исходов",
    source: "Выгрузка outcomes по independent, переданная владельцем данных",
    coverage: "15 755 размещений; published, timeout, отказ блогера, отмены, data gap и WIP",
    note: "Count Fill Rate зрелой наблюдаемой когорты: 75,83%. Timeout и отказ блогера — 22,35 п.п. count-FR space. Это count-метрика без GMV-веса и не заменяет финансовый Fill Rate октября.",
  },
  {
    id: "sheets-weekly-2026",
    area: "Direct",
    evidence: "Факт",
    period: "Операционный weekly-срез 2026; снимок 19 ноября 2026",
    source: "Google Sheets · wow_unit_economics / weekly и Метрики_weekly",
    sourceUrl: "https://docs.google.com/spreadsheets/d/10Vq0KRlbYD_YFt9F0PcNmLWFbcTfPmk0z8aldsg27rI/edit",
    sourceRange: "weekly!A1:P18; Метрики_weekly!A1:M24",
    coverage: "Определения Fill Rate, auto-timeout, TTFL/TTNFL, Data Coverage и текущие продуктовые рычаги",
    note: "Недельный срез не подменяет месячный финансовый факт. Для GMV нужен статус published и единый период/сегмент.",
  },
  {
    id: "direction-economics-2026-09",
    area: "Финансы",
    evidence: "Факт",
    period: "Июнь-сентябрь 2026, месячный факт; импорт 19 ноября 2026",
    source: "CSV-выгрузки «Экономика направлений»: P&L, методика, драйверы и динамика",
    coverage: "Platform P&L: published GMV, GP, CM, прямой OPEX, Level 1 и Segment EBITDA; Services и UGC исключены из Platform scope",
    note: "GMV признаётся после published, эквайринг включён в COGS; подтверждено владельцем источника. Jul-Sep - исторический corridor, не текущий baseline. Level 1 и Segment EBITDA не подменяют CM. Take Rate временно показан как единый 22,1% proxy по GP Margin сентября, а не как финально выделенная коммерческая комиссия.",
  },
  {
    id: "finance-current-2026",
    area: "Финансы",
    evidence: "Факт",
    period: "Октябрь-ноябрь 2026",
    source: "Внутренний финансовый срез Platform",
    coverage: "Текущий рабочий коридор GMV и CM",
    note: "Исторический ID сохранён для совместимости. Текущий переносимый контракт зафиксирован в sheets-portal-economics; депозит не равен GMV.",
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
    period: "Top-down ориентир 2027",
    source: "Рабочая стратегическая модель",
    coverage: "Direct, агентства и CM Platform",
    note: "Не является run-rate со включёнными фичами. Проверяется через драйверы Fill Rate, Retention, Supply и cost-to-serve.",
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
    id: "supply-inbound-2026",
    area: "Supply",
    evidence: "Факт",
    period: "Текущий ежемесячный ориентир; период уточняется перед защитой",
    source: "Управленческая оценка команды Platform",
    coverage: "Около 950 входящих блогеров/каналов в месяц; около 700 проходят в каталог",
    note: "Ориентировочная конверсия входящий кандидат → карточка каталога составляет около 73,7%. Это верхняя часть Supply-воронки, а не active Supply, CAC или финансовый эффект.",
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
