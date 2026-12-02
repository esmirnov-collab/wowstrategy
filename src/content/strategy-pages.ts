import { currentFunnel, financialMetricContracts, type Evidence } from "./finance";
import type { Quarter } from "./initiatives";

export type FactCard = {
  label: string;
  value: string;
  detail: string;
  evidence: Evidence;
  accent?: "teal" | "purple" | "orange" | "muted";
};

export const directionViews = [
  {
    id: "direct",
    label: "Direct",
    title: "Прямой self-service",
    economicsIds: ["new-direct", "repeat-direct", "direct-total"],
    description: "Основной источник CM Platform. Рост начинается с успешного первого поста, Fill Rate и повторяемой кампании, а не с ухода клиента в managed.",
    scaleRule: "Масштабировать после улучшения реализации созданного спроса и раздельного контроля Activity / Cash Retention.",
    drivers: ["Gross Bookings и Demand ARPU", "Fill Rate по деньгам и размещениям", "Retention, churn и повтор успешной кампании"],
    evidence: "Расчёт" as Evidence,
    accent: "teal" as const,
  },
  {
    id: "agency",
    label: "Агентства",
    title: "Агентская платформа",
    economicsIds: ["agency"],
    description: "Портфельный GMV создаётся через Agency Workspace. Это не повод смешивать агентскую экономику с более маржинальным direct или заменять продукт ручным аккаунтингом.",
    scaleRule: "Масштабировать при сохранении отдельного CM%, повторяемого workflow и управляемого cost-to-serve.",
    drivers: ["Активные агентства и бренды на агентство", "Кампании на бренд и Fill Rate", "Take Rate, rebate и стоимость поддержки"],
    evidence: "Допущение" as Evidence,
    accent: "purple" as const,
  },
  {
    id: "ugc",
    label: "UGC",
    title: "UGC на платформе",
    economicsIds: ["ugc"],
    description: "В стратегическом scope - да; в базовой финансовой модели - нет. Направление является проверяемым upside с отдельной unit-экономикой заказа.",
    scaleRule: "Не включать в base P&L до прохождения ворот ликвидности, выполнения, прав, поддержки и положительного CM заказа.",
    drivers: ["Покупатели, заказы и средний чек", "time-to-fill и Completion Rate", "CM заказа после всех переменных затрат"],
    evidence: "Пилот" as Evidence,
    accent: "orange" as const,
  },
];

export const platformScope = {
  included: ["Прямой self-service размещений", "Агентская платформа", "UGC на платформе - только после пилотных ворот", "Общие слои: каталог, Supply, данные, trust layer и платёжные механики"],
  excluded: ["Full Service", "Managed UGC", "Рост managed-направлений", "GMV, переданный из self-service в managed, как выполнение цели Platform"],
};

export const directFacts: FactCard[] = [
  { label: "Fill Rate по деньгам", value: "59%", detail: "Октябрь 2026. Реализация спроса ниже целевого коридора 80-85%.", evidence: "Факт", accent: "teal" },
  { label: "Fill Rate по размещениям", value: "58,4%", detail: "Расчёт октября 2026: (1 024 заявок − 426 отмен) / 1 024. Нужна сверка с event published в DWH.", evidence: "Расчёт", accent: "teal" },
  { label: "Заявки / отмены", value: "1 024 / 426", detail: "Октябрь 2026; отмены - 41,6% созданных заявок.", evidence: "Факт", accent: "orange" },
  { label: "auto-timeout", value: "221", detail: "51,9% всех отмен в октябре 2026 - крупнейшая наблюдаемая причина.", evidence: "Факт", accent: "orange" },
  { label: "Activity Retention", value: "40%", detail: "Октябрь 2026; расчётный LT - 1,67 месяца. Среднегодовая оценка 2026 - 44,3%.", evidence: "Факт", accent: "purple" },
];

export { currentFunnel as activationFunnel };

export const cancellationContext = {
  period: "октябре 2026",
  sourceId: "direct-oct-2026",
};

export const cancellationReasons = [
  { label: "auto-timeout", value: 221, share: "51,9%", color: "#FF6D7B" },
  { label: "Отказ блогера", value: 132, share: "31,0%", color: "#FFB35A" },
  { label: "Администратор, клиент и прочие", value: 73, share: "17,1%", color: "#75849A" },
];

export const directDiagnosticNarrative = {
  activation: {
    title: "Депозит - не признанный GMV",
    description: "Из 97 пополнивших 25 не получили GMV в окне наблюдения. Это отдельная продуктовая потеря, а не успех воронки.",
  },
  execution: {
    title: "Supply - главная наблюдаемая причина отмен",
    description: "auto-timeout и отказ блогера составили 82,9% отмен. Эти причины нельзя лечить только acquisition или интерфейсом корзины.",
  },
};

export const dataCoverageTargets = [
  { label: "TG ≥80%", tone: "teal" as const },
  { label: "VK/MAX ≥50%", tone: "purple" as const },
  { label: "Нативы ≥20%", tone: "orange" as const },
];

export const directProductContours = [
  { title: "Надёжный запуск", description: "Резерв, мягкий overbooking, автозамены и правила реакции превращают уже созданный спрос в опубликованный GMV.", metric: "Fill Rate и auto-timeout", tone: "teal" },
  { title: "Управляемый медиаплан", description: "Пресеты, похожие кандидаты, карточка 2.0 и Supply-сигналы заменяют поштучный выбор без обещания продаж.", metric: "Demand ARPU и Unmet Supply Demand", tone: "purple" },
  { title: "Повторяемость кампании", description: "Отчёт, бенчмарки и запуск следующей РК связывают успешное размещение с новым бюджетом, а не только с дожигом баланса.", metric: "Activity и Cash Retention", tone: "orange" },
];

export const agencyFacts: FactCard[] = [
  { label: "Роль в выходном темпе", value: "29,8% GMV", detail: "4,44 млн ₽ GMV/мес. из 14,91 млн ₽ целевого Platform run-rate.", evidence: "Расчёт", accent: "purple" },
  { label: "Целевой портфель", value: "25 агентств", detail: "Рабочее допущение для выходного темпа; активность не равна количеству зарегистрированных аккаунтов.", evidence: "Допущение", accent: "purple" },
  { label: "CM% агентств", value: "15,9%", detail: "Ниже direct, поэтому рост требует отдельного контроля cost-to-serve и условий rebate.", evidence: "Допущение", accent: "orange" },
  { label: "Принцип удержания", value: "Продукт + экономика", detail: "Без account protection: WOWBlogger может работать с брендом напрямую.", evidence: "Факт", accent: "teal" },
];

export const agencyCapabilities = [
  "Роли и доступы внутри агентства",
  "Мульти-ИНН и несколько клиентских пространств",
  "Повторяемый workflow кампании и копирование медиаплана",
  "ЭДО, документы и правила rebate без ручного учёта",
  "White-label КП и портфельная аналитика по брендам",
  "Качество сервиса как продуктовый SLA, а не неограниченный аккаунтинг",
];

export const ugcFacts: FactCard[] = [
  { label: "Базовый вклад", value: "0", detail: "UGC не добавляется к базовому Platform P&L до доказательства unit-экономики.", evidence: "Пилот", accent: "orange" },
  { label: "Модель", value: "Marketplace", detail: "Не Full Service и не текущий managed UGC: заказ, права, приёмка и доверие должны работать в продукте.", evidence: "Пилот", accent: "orange" },
  { label: "Главный риск", value: "Ручной delivery", detail: "Если сделка не проходит без ручного сопровождения, масштабирование не обосновано.", evidence: "Факт", accent: "muted" },
  { label: "Решение", value: "Пилотные ворота", detail: "Продолжить, скорректировать или остановить по ликвидности и CM заказа.", evidence: "Пилот", accent: "teal" },
];

export const ugcGates = [
  { stage: "1. Ликвидность", check: "Есть спрос, подходящий Supply и приемлемый time-to-fill.", decision: "Не запускать масштабирование при дефиците одной из сторон." },
  { stage: "2. Выполнение", check: "Бриф, права, правки, приёмка и отмены измеряются в едином workflow.", decision: "Не допускать скрытый managed delivery." },
  { stage: "3. Экономика", check: "Положительный CM заказа после привлечения, модерации, поддержки и рисков отмен.", decision: "Не включать GMV в base P&L без подтверждения." },
  { stage: "4. Повторяемость", check: "Покупатель возвращается, Supply выполняет SLA, trust layer снижает неопределённость.", decision: "Только тогда обсуждать расширение пилота." },
];

export const supplyFacts: FactCard[] = [
  { label: "Период портфеля", value: "6 месяцев", detail: "Direct self-service + агентства; managed-направления исключены.", evidence: "Факт", accent: "teal" },
  { label: "GMV Telegram", value: "60,2%", detail: "Основная сеть по GMV платформенного портфеля за период.", evidence: "Расчёт", accent: "teal" },
  { label: "Data Coverage", value: "≥80% TG", detail: "Целевой порог полного покрытия данных для Telegram; VK/MAX ≥50%, нативы ≥20%.", evidence: "Допущение", accent: "purple" },
  { label: "Ключевой дефект", value: "Unmet Supply Demand", detail: "Нужный канал не найден, недоступен или не вызывает доверия - бюджет теряется до корзины.", evidence: "Пилот", accent: "orange" },
];

export const dataMaturity = [
  { stage: "01", title: "Собрать и определить", detail: "Сегмент, сеть, формат, статус, причина отмены, период, источник и evidence level для каждой ключевой метрики.", condition: "Основа для любого сравнения" },
  { stage: "02", title: "Применить правила", detail: "Ограничения, стоп-тематики, SLA, статусы доступности и простые подсказки снижают неопределённость до запуска.", condition: "Объяснимо и обратимо" },
  { stage: "03", title: "Построить бенчмарки", detail: "Сравнение форматов и сегментов, оценка надёжности, похожие кандидаты и очередность следующего действия.", condition: "После проверки качества данных" },
  { stage: "04", title: "Помочь пользователю", detail: "Помощник объясняет рекомендации, показывает уверенность и оставляет право ручной корректировки.", condition: "Не автономный запуск и не прогноз продаж" },
];

export const commercialModels = [
  { model: "CPP", readiness: "Основная", use: "Базовый коммерческий контур размещений", requirement: "Надёжный Supply, прозрачные статусы и фактическая публикация", decision: "Масштабировать как core" },
  { model: "CPV", readiness: "После верификации", use: "Медиа-эффективность там, где просмотры сопоставимы", requirement: "Проверка просмотров, антифрод и единые определения", decision: "Подключать выборочно" },
  { model: "CPA", readiness: "Узкий пилот", use: "Только для измеримых сценариев", requirement: "Данные об outcome, договорённости по атрибуции и контроль качества", decision: "Не обещать универсальный результат" },
  { model: "RevShare", readiness: "Узкий пилот", use: "Отдельные согласованные кейсы", requirement: "Права на данные, измеримая выручка, риски возвратов и финансовый контур", decision: "Не включать в base P&L" },
];

export const creatorReinvestment = {
  bonus: "+5%",
  title: "Замкнутый контур спроса с бонусом",
  description: "Покупка продвижения креатором может увеличивать внутренний спрос, только если бонус защищён от вывода, самопокупки и круговых сделок.",
};

export const reinvestmentControls = [
  "+5% начисляется только на внутренний баланс verified creator.",
  "Бонус не выводится и имеет лимиты и срок действия.",
  "Проверяются self-buy, круговые сделки и аномалии транзакций.",
  "Контур оценивается по удержанию Supply и чистому эффекту после фрода, а не только по обороту.",
];

export type RoadmapItem = {
  quarter: Quarter;
  title: string;
  changes: string[];
  shift: string;
  metrics: string[];
  decision: string;
  evidence: Evidence;
};

export const roadmap: RoadmapItem[] = [
  {
    quarter: "Q1",
    title: "Реализовать уже созданный спрос",
    changes: ["Единые события и определения", "Надёжность Supply: SLA, статусы, реакция на молчание", "Agency Workspace - базовый контур", "Микрокоманда: цикл проблема → релиз → измерение"],
    shift: "Следующий квартал начинается с прозрачного исполнения и сопоставимых данных, а не со спорных отчётов.",
    metrics: ["Fill Rate по деньгам и размещениям", "auto-timeout", "0 GMV depositor", "доля метрик с contract"],
    decision: "Продолжить только решения, которые сдвигают реализацию спроса без роста ручного сервиса.",
    evidence: "Факт",
  },
  {
    quarter: "Q2",
    title: "Сделать кампанию повторяемой",
    changes: ["Карточка Supply 2.0 и Data Coverage", "Повтор кампании, отчёт и бенчмарки", "Портфельный workflow и коммерческий контур агентств", "Раздельное управление Take Rate, GP Margin и CM%"],
    shift: "Повторный бюджет и агентский портфель становятся продуктовой, а не операционной функцией.",
    metrics: ["Activity / Cash Retention", "Data Coverage", "CM% агентств", "Unmet Supply Demand"],
    decision: "Усиливать направления, где рост удержания не маскируется дожигом старого баланса.",
    evidence: "Допущение",
  },
  {
    quarter: "Q3",
    title: "Расширить рабочее место закупщика",
    changes: ["Рекомендации и подборки с объяснениями", "Creator reinvestment в защищённом контуре", "Контролируемый UGC-пилот", "Выборочное развитие нативного Supply"],
    shift: "Platform помогает принять решение быстрее, но не заменяет контроль пользователя и не даёт обещаний продаж.",
    metrics: ["применение рекомендаций", "Fraud flags", "time-to-fill UGC", "CM заказа UGC"],
    decision: "Не переносить пилот в основной план без доказательства данных, контроля и unit-экономики.",
    evidence: "Пилот",
  },
  {
    quarter: "Q4",
    title: "Принять решения о масштабировании",
    changes: ["Проверка UGC-порогов", "Корректировка Supply-портфеля по contribution", "Обновление финансового коридора и metric contracts", "Проверка эффекта AI-DLC на скорость и качество"],
    shift: "Ставки на следующий период основываются на подтверждённых сдвигах метрик, а не на количестве выпущенных функций.",
    metrics: ["CM% Platform", "Supply Coverage", "UGC gates", "problem-to-release и first impact"],
    decision: "Масштабировать, корректировать или останавливать ставку по заранее заданному порогу.",
    evidence: "Расчёт",
  },
];

export const governanceCadence = [
  { cadence: "Еженедельно", purpose: "Исполнение и потери спроса", artifacts: ["Fill Rate в ₽ и размещениях", "отмены по причинам", "SLA и auto-timeout", "Unmet Supply Demand - первые сигналы"] },
  { cadence: "Ежемесячно", purpose: "Экономика и удержание", artifacts: ["GMV / GP / CM по направлению", "Take Rate отдельно от CM%", "Activity / Cash Retention и churn", "cost-to-serve агентств"] },
  { cadence: "Ежеквартально", purpose: "Ставки и решения", artifacts: ["Metric contracts", "пилотные ворота", "вклад инициатив без двойного учёта", "решение: продолжить / скорректировать / остановить"] },
];

export const founderDecisions = [
  "Зафиксировать границу Platform P&L: managed-направления не засчитываются в достижение Platform-порогов.",
  "Подтвердить первичный фокус на реализации существующего спроса и первом успешном посте до масштабирования acquisition.",
  "Подтвердить Agency Workspace как отдельный продуктовый контур с контролем CM и cost-to-serve.",
  "Оставить UGC в формате gated pilot с нулевым вкладом в базовый P&L до доказательства unit-экономики.",
  "Подтвердить data-first последовательность и объяснимый ИИ с ручной корректировкой вместо автономного запуска кампаний.",
  "Подтвердить переход к микрокомандам / AI-DLC без роста R&D-бюджета как гипотезу с измеримым эффектом.",
];

export const metricDefinitions = [
  ...financialMetricContracts.map(({ label, definition }) => ({ term: label, definition })),
  { term: "Activity Retention", definition: "Доля активных с GMV в t−1, которые сделали GMV >0 в месяце t." },
  { term: "Cash Retention", definition: "Доля активных с GMV в t−1, сделавших новый депозит в t." },
  { term: "Unmet Supply Demand", definition: "Планируемый бюджет квалифицированных запросов, где не найдено достаточно релевантных, доступных и доверенных кандидатов." },
];

export const appendixNotes = [
  "Все финансовые пороги представлены в месяц и относятся только к Platform scope.",
  "Сеть в портфеле означает direct self-service + агентства за шесть месяцев; managed-направления исключены.",
  "Факт подтверждён внутренними данными за указанный период; расчёт следует из формулы; допущение требует проверки; пилот требует контролируемого эксперимента.",
  "Нельзя складывать эффекты изолированных инициатив, если они воздействуют на один драйвер Fill Rate, Retention или CM.",
];
