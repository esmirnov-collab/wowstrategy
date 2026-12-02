export type Evidence = "Факт" | "Расчёт" | "Допущение" | "Пилот";

export type FinancialMetricContract = {
  id: "gross-bookings" | "gmv" | "take-rate" | "gp" | "adjusted-gp" | "cm" | "cm-rate";
  layer: string;
  label: string;
  definition: string;
  formula: string;
  recognition: string;
  managementUse: string;
  notSubstituteFor: string;
  status: "Согласовано для MVP" | "Требует утверждения финансов";
  sourceId: string;
  evidence: Evidence;
};

/**
 * Финансовая семантика для интерфейса и будущего data contract.
 * Это не бухгалтерская учётная политика и не источник новых сумм.
 * Adjusted GP остаётся слоем сверки: пока финансовая функция не утвердила каталог
 * корректировок, его нельзя подставлять вместо GP или CM в пороги Platform.
 */
export const financialMetricContracts: FinancialMetricContract[] = [
  {
    id: "gross-bookings",
    layer: "Денежный спрос до исполнения",
    label: "Gross Bookings",
    definition: "Сумма пополнений баланса (top-ups) за период до фактической публикации размещений.",
    formula: "Σ top-ups за период",
    recognition: "Не становится GMV, пока размещение не опубликовано.",
    managementUse: "Показывает внесённый денежный спрос и потери между пополнением и публикацией.",
    notSubstituteFor: "Published GMV, выручка или Cash Retention.",
    status: "Согласовано для MVP",
    sourceId: "data-contract-2026",
    evidence: "Факт",
  },
  {
    id: "gmv",
    layer: "Признанный оборот",
    label: "GMV",
    definition: "Сумма успешно опубликованных размещений в границе Platform.",
    formula: "Σ published-размещений direct + агентства + допущенный UGC",
    recognition: "Признаётся при published; депозит, заявка и accepted-статус недостаточны.",
    managementUse: "База реализации спроса и финансовой траектории Platform.",
    notSubstituteFor: "Gross Bookings, депозит или managed GMV.",
    status: "Согласовано для MVP",
    sourceId: "data-contract-2026",
    evidence: "Факт",
  },
  {
    id: "take-rate",
    layer: "Коммерческий рычаг",
    label: "Take Rate",
    definition: "Коммерческая комиссия Platform в GMV по условиям модели оплаты.",
    formula: "Коммерческая комиссия Platform / GMV",
    recognition: "Считается в одном периоде, scope и разрезе модели оплаты с GMV.",
    managementUse: "Управление ценой, скидками, rebate и условиями коммерческой модели.",
    notSubstituteFor: "GP Margin, GP, CM или CM%.",
    status: "Согласовано для MVP",
    sourceId: "data-contract-2026",
    evidence: "Факт",
  },
  {
    id: "gp",
    layer: "Валовая прибыль",
    label: "GP",
    definition: "GMV за вычетом выплат Supply и эквайринга до последующих переменных расходов.",
    formula: "GMV − выплаты Supply − эквайринг",
    recognition: "Показывается только в том же периоде и Platform scope, что и GMV.",
    managementUse: "Промежуточный слой unit-экономики до партнёрских выплат, лояльности, ОРД и иных переменных расходов.",
    notSubstituteFor: "Take Rate, Adjusted GP, CM или CM%.",
    status: "Требует утверждения финансов",
    sourceId: "data-contract-2026",
    evidence: "Факт",
  },
  {
    id: "adjusted-gp",
    layer: "Сверка корректировок",
    label: "Adjusted GP",
    definition: "GP после явно утверждённых корректировок финансов за конкретный период.",
    formula: "GP ± корректировки с типом, знаком, периодом, владельцем и первичным документом",
    recognition: "Используется только как прозрачная сверка после согласования каталога корректировок с финансами.",
    managementUse: "Объясняет влияние разовых или учётных корректировок, не маскируя базовую операционную экономику.",
    notSubstituteFor: "GP, CM, CM% или продуктовый KPI.",
    status: "Требует утверждения финансов",
    sourceId: "data-contract-2026",
    evidence: "Факт",
  },
  {
    id: "cm",
    layer: "Contribution Margin",
    label: "CM",
    definition: "GP за вычетом партнёрских выплат, лояльности, ОРД и иных переменных расходов.",
    formula: "GP − партнёрские выплаты − лояльность − ОРД − прочие переменные расходы",
    recognition: "Основа финансовых порогов только в Platform scope и за единый период.",
    managementUse: "Управление вкладом направлений и покрытием прямого OPEX Platform.",
    notSubstituteFor: "GP, Adjusted GP, Take Rate или CM%.",
    status: "Согласовано для MVP",
    sourceId: "data-contract-2026",
    evidence: "Факт",
  },
  {
    id: "cm-rate",
    layer: "Норма вклада",
    label: "CM%",
    definition: "Доля Contribution Margin в признанном GMV.",
    formula: "CM / GMV",
    recognition: "Числитель и знаменатель должны иметь одинаковые период, Platform scope и сегмент.",
    managementUse: "Сравнение качества роста между направлениями без подмены абсолютного CM.",
    notSubstituteFor: "Take Rate, GP Margin, GP или абсолютный CM.",
    status: "Согласовано для MVP",
    sourceId: "data-contract-2026",
    evidence: "Факт",
  },
];


export type EconomicsDataSource = {
  id: string;
  label: string;
  status: string;
  refreshedAt: string;
  location: string;
  sourceUrl: string;
  sourceRange: string;
  migration: string;
};

/**
 * Временный data contract: Google Sheets остаётся текущим источником экономики.
 * Портал отображает проверенный snapshot contract-вкладки, а не пытается
 * выполнять браузерные запросы с доступом пользователя к таблице.
 */
export const economicsDataSource: EconomicsDataSource = {
  id: "sheets-portal-economics",
  label: "Google Sheets · wow_unit_economics",
  status: "Временный source of truth",
  refreshedAt: "19 ноября 2026",
  location: "portal_economics",
  sourceUrl: "https://docs.google.com/spreadsheets/d/10Vq0KRlbYD_YFt9F0PcNmLWFbcTfPmk0z8aldsg27rI/edit",
  sourceRange: "portal_economics!A6:K16",
  migration: "При готовности Metabase заменяет источник и refresh-механику, не меняя определения, scope и стабильные ID метрик.",
};

export const financialThresholds = [
  {
    id: "current",
    sourceId: "sheets-portal-economics",
    label: "Текущий рабочий коридор",
    gmv: "2,46-3,20 млн ₽",
    gmvValue: 3.202537,
    cm: "0,38-0,52 млн ₽",
    cmValue: 0.517936,
    detail: "Факт / оценка последних месяцев; дожиг холдов не подменяет новый спрос.",
    tone: "muted",
    evidence: "Факт" as Evidence,
  },
  {
    id: "level-1",
    sourceId: "sheets-portal-economics",
    label: "ТБУ Уровня 1",
    gmv: "8,10 млн ₽",
    gmvValue: 8.1,
    cm: "1,62 млн ₽",
    cmValue: 1.62,
    detail: "Покрытие прямого OPEX Platform.",
    tone: "teal",
    evidence: "Расчёт" as Evidence,
  },
  {
    id: "target",
    sourceId: "sheets-portal-economics",
    label: "Top-down ориентир 2027",
    gmv: "14,91 млн ₽",
    gmvValue: 14.91,
    cm: "3,13 млн ₽",
    cmValue: 3.13,
    detail: "Ориентир от ТБУ и ограничений; не сумма инициатив и не feature run-rate.",
    tone: "purple",
    evidence: "Допущение" as Evidence,
  },
  {
    id: "level-2",
    sourceId: "sheets-portal-economics",
    label: "ТБУ Уровня 2",
    gmv: "29,69 млн ₽",
    gmvValue: 29.69,
    cm: "6,68 млн ₽",
    cmValue: 6.68,
    detail: "Полная окупаемость разработки в текущей модели аллокации.",
    tone: "orange",
    evidence: "Расчёт" as Evidence,
  },
];

export const directionEconomics = [
  {
    id: "new-direct",
    sourceId: "sheets-unit-economics",
    name: "Новые прямые клиенты",
    units: "165 клиентов",
    gmv: "3,49 млн ₽",
    cmRate: "22,5%",
    cm: "0,78 млн ₽",
    role: "Активация новой базы",
    color: "teal",
    evidence: "Допущение" as Evidence,
  },
  {
    id: "repeat-direct",
    sourceId: "sheets-unit-economics",
    name: "Повторные прямые клиенты",
    units: "140 клиентов",
    gmv: "6,99 млн ₽",
    cmRate: "23,5%",
    cm: "1,64 млн ₽",
    role: "Ключевая маржинальная база",
    color: "teal",
    evidence: "Допущение" as Evidence,
  },
  {
    id: "direct-total",
    sourceId: "sheets-unit-economics",
    name: "Прямой self-service",
    units: "305 клиентов",
    gmv: "10,48 млн ₽",
    cmRate: "~23,2%",
    cm: "~2,43 млн ₽",
    role: "70% GMV и ~77% CM Platform",
    color: "teal",
    evidence: "Расчёт" as Evidence,
  },
  {
    id: "agency",
    sourceId: "sheets-unit-economics",
    name: "Агентская платформа",
    units: "25 агентств",
    gmv: "4,44 млн ₽",
    cmRate: "15,9%",
    cm: "0,71 млн ₽",
    role: "Масштабируемый канал оборота без постоянного внутреннего аккаунтинга",
    color: "purple",
    evidence: "Допущение" as Evidence,
  },
  {
    id: "ugc",
    sourceId: "ugc-pilot-framework",
    name: "UGC на платформе",
    units: "Пилот",
    gmv: "Не входит в base",
    cmRate: "Пилот",
    cm: "Пилот",
    role: "Upside после доказательства ликвидности и CM",
    color: "orange",
    evidence: "Пилот" as Evidence,
  },
];


export type ScenarioSensitivity = {
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
  activeHypotheses: number;
  fillRate: string;
  retention: string;
  cmRate: string;
  gmv: string;
  cm: string;
  versusLevel1: string;
  sourceId: string;
};

/**
 * Bottom-up sensitivity of hypotheses currently enabled in `моделирование`.
 * It exists to test driver interactions; it neither becomes a top-down target
 * nor allows initiatives to be summed as promised financial contribution.
 */
export const scenarioSensitivity: ScenarioSensitivity[] = [
  { quarter: "Q1", activeHypotheses: 10, fillRate: "79,8%", retention: "53,46%", cmRate: "19,92%", gmv: "9,14 млн ₽", cm: "1,82 млн ₽", versusLevel1: "+1,04 млн ₽ GMV · +0,20 млн ₽ CM", sourceId: "sheets-portal-economics" },
  { quarter: "Q2", activeHypotheses: 11, fillRate: "79,8%", retention: "55,86%", cmRate: "20,32%", gmv: "11,59 млн ₽", cm: "2,36 млн ₽", versusLevel1: "+3,49 млн ₽ GMV · +0,74 млн ₽ CM", sourceId: "sheets-portal-economics" },
  { quarter: "Q3", activeHypotheses: 11, fillRate: "79,8%", retention: "55,86%", cmRate: "20,32%", gmv: "11,59 млн ₽", cm: "2,36 млн ₽", versusLevel1: "+3,49 млн ₽ GMV · +0,74 млн ₽ CM", sourceId: "sheets-portal-economics" },
  { quarter: "Q4", activeHypotheses: 11, fillRate: "79,8%", retention: "55,86%", cmRate: "20,32%", gmv: "11,59 млн ₽", cm: "2,36 млн ₽", versusLevel1: "+3,49 млн ₽ GMV · +0,74 млн ₽ CM", sourceId: "sheets-portal-economics" },
];

export const currentFunnel = [
  { name: "Регистрации", value: 679, label: "679", conversion: "100%", color: "#5CA8FF" },
  { name: "Депозиты", value: 97, label: "97", conversion: "14,3%", color: "#FFB35A" },
  { name: "Есть GMV", value: 72, label: "72", conversion: "74,2% от депозитов", color: "#36D5C5" },
];

export const networkPortfolio = [
  { network: "Telegram", sourceId: "portfolio-6m-2026", placements: 1602, gmv: 6984570, gp: 1865812, margin: 26.7, avgCheck: 4360, status: "Основная", focus: "Надёжность Supply и Fill Rate", color: "#36D5C5" },
  { network: "VK", sourceId: "portfolio-6m-2026", placements: 820, gmv: 2146637, gp: 510767, margin: 23.8, avgCheck: 2618, status: "Развивать", focus: "Привлечение Supply и пакетные посевы", color: "#8064FF" },
  { network: "MAX", sourceId: "portfolio-6m-2026", placements: 517, gmv: 998556, gp: 259917, margin: 26.0, avgCheck: 1931, status: "Тест спроса", focus: "Пресеты и discoverability", color: "#5CA8FF" },
  { network: "YouTube", sourceId: "portfolio-6m-2026", placements: 112, gmv: 832380, gp: 205765, margin: 24.7, avgCheck: 7432, status: "Развивать", focus: "Премиальные нативные интеграции", color: "#FFB35A" },
  { network: "TikTok", sourceId: "portfolio-6m-2026", placements: 56, gmv: 445092, gp: 97223, margin: 21.8, avgCheck: 7948, status: "Выборочно", focus: "Курируемый нативный Supply", color: "#D16FFF" },
  { network: "Дзен", sourceId: "portfolio-6m-2026", placements: 41, gmv: 166575, gp: 52065, margin: 31.3, avgCheck: 4063, status: "Заморозить", focus: "Без enrichment до оценки marginal contribution", color: "#A8B8CD" },
  { network: "ОК", sourceId: "portfolio-6m-2026", placements: 27, gmv: 35036, gp: 10536, margin: 30.1, avgCheck: 1298, status: "Заморозить", focus: "Архивный режим / sunset-оценка", color: "#75849A" },
];

export const formatMoney = (value: number) =>
  new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(value / 1_000_000) + " млн ₽";
