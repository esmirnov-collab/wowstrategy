import type { Evidence } from "./finance";

export type InitiativeDirection = "direct" | "agency" | "ugc" | "supply" | "data" | "commercial" | "shared";
export type InitiativeStatus = "Сейчас" | "Далее" | "После доказательства";
export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";

export type InitiativeImpact = {
  metric: string;
  range: string;
  basis: string;
};

export type InitiativeOverlap = {
  driverGroup: string;
  overlapsWith: string[];
  rule: string;
};

export type Initiative = {
  id: string;
  title: string;
  direction: InitiativeDirection;
  primaryMetric: string;
  primaryMetricId: string;
  secondaryMetrics: string[];
  quarter: Quarter;
  status: InitiativeStatus;
  evidence: Evidence;
  sourceId: string;
  threshold: string;
  description: string;
  potentialImpact: InitiativeImpact;
  overlap: InitiativeOverlap;
  quarterlyPath: Record<Quarter, string>;
};

/**
 * Диапазоны ниже — целевые сдвиги драйверов, а не обещание GMV/CM.
 * Инициативы в одной driverGroup пересекаются и не суммируются: их
 * результат подтверждается на общем узле metric tree с единым baseline.
 */
export const initiatives: Initiative[] = [
  {
    id: "reliable-execution",
    title: "Надёжное исполнение заявки",
    direction: "direct",
    primaryMetric: "Fill Rate по деньгам",
    primaryMetricId: "fill-rate",
    secondaryMetrics: ["auto-timeout", "время замены", "0 GMV depositor"],
    quarter: "Q1",
    status: "Сейчас",
    evidence: "Факт",
    sourceId: "sheets-weekly-2026",
    threshold: "Подтверждённый Fill Rate растёт без перевода клиента в managed; auto-timeout <12% отмен.",
    description: "Резерв, мягкий overbooking, автозамены и карантин молчунов устраняют потери созданного спроса до публикации.",
    potentialImpact: {
      metric: "Fill Rate по деньгам",
      range: "+0–10 п.п. к подтверждённому baseline",
      basis: "В weekly-flow ожидается +10 п.п.; финансовый эффект допускается только после сверки события published и периода.",
    },
    overlap: {
      driverGroup: "Исполнение спроса",
      overlapsWith: ["supply-reliability", "supply-card-2"],
      rule: "Не складывать с эффектами надёжности Supply и качества подбора: оценивать итоговый сдвиг одного Fill Rate.",
    },
    quarterlyPath: {
      Q1: "0–5 п.п.: статусы, резерв и тест флоу.",
      Q2: "5–10 п.п.: подтверждение на published-размещениях.",
      Q3: "Удержать сдвиг при росте потока; искать потери по причинам.",
      Q4: "Пересмотреть коридор на фактическом mix каналов и сегментов.",
    },
  },
  {
    id: "direct-workspace",
    title: "Рабочее место повторной кампании",
    direction: "direct",
    primaryMetric: "Activity Retention",
    primaryMetricId: "retention",
    secondaryMetrics: ["Cash Retention", "использование отчёта", "повтор успешной РК"],
    quarter: "Q2",
    status: "Далее",
    evidence: "Допущение",
    sourceId: "sheets-unit-economics",
    threshold: "Activity Retention 55–58%; отдельно контролировать новый депозит, churn и дожиг остатка.",
    description: "Отчёт, бенчмарки, клонирование удачной кампании и реактивация формируют повторяемость без ручного ведения клиента.",
    potentialImpact: {
      metric: "Activity Retention",
      range: "+0–8 п.п. к когорте с сопоставимым периодом",
      basis: "Октябрьский факт 40%; top-down ориентир использует 58,3% — ни одна инициатива не получает весь разрыв себе.",
    },
    overlap: {
      driverGroup: "Повторяемость спроса",
      overlapsWith: ["demand-capture", "explainable-assistant"],
      rule: "Не складывать сдвиги от отчёта, discovery и рекомендаций: проверять одну когорту Activity и Cash Retention.",
    },
    quarterlyPath: {
      Q1: "Нулевая точка: когорты, churn-причины и событие повторной РК.",
      Q2: "0–3 п.п.: отчёт и клонирование успешной кампании.",
      Q3: "3–8 п.п.: повторяемый workflow и реактивация по триггеру.",
      Q4: "Подтвердить устойчивость по Activity и Cash Retention отдельно.",
    },
  },
  {
    id: "demand-capture",
    title: "Сбор и объяснение спроса до заявки",
    direction: "direct",
    primaryMetric: "Gross Bookings ARPU",
    primaryMetricId: "demand-arpu",
    secondaryMetrics: ["Unmet Supply Demand", "регистрация → депозит", "TTFL"],
    quarter: "Q2",
    status: "Далее",
    evidence: "Пилот",
    sourceId: "data-contract-2026",
    threshold: "Принята единая оценка квалифицированного ненайденного спроса по ключевым сетям.",
    description: "Гостевой медиаплан, пресеты и понятный feedback фиксируют бюджет, который не дошёл до корзины из-за дефицита Supply.",
    potentialImpact: {
      metric: "Покрытие квалифицированного Unmet Supply Demand",
      range: "+0–30 п.п. запросов с причиной и оценкой бюджета",
      basis: "Сначала измерение потери; без baseline нельзя приписывать ей GMV или заявлять рост конверсии.",
    },
    overlap: {
      driverGroup: "Повторяемость спроса",
      overlapsWith: ["supply-card-2", "explainable-assistant"],
      rule: "Не считать один и тот же найденный канал одновременно эффектом пресета, карточки и рекомендации.",
    },
    quarterlyPath: {
      Q1: "Определить событие «нужный канал не найден» и квалификацию бюджета.",
      Q2: "0–15 п.п.: пресеты и feedback в медиаплане.",
      Q3: "15–30 п.п.: разбор причин по сетям и тематикам.",
      Q4: "Связать устранённый дефицит с фактом корзины и published GMV.",
    },
  },
  {
    id: "agency-workspace",
    title: "Agency Workspace",
    direction: "agency",
    primaryMetric: "GMV агентств",
    primaryMetricId: "agency-gmv",
    secondaryMetrics: ["бренды на агентство", "Fill Rate", "cost-to-serve"],
    quarter: "Q1",
    status: "Сейчас",
    evidence: "Допущение",
    sourceId: "sheets-unit-economics",
    threshold: "Агентский поток не требует ручного аккаунтинга для повторяемого запуска.",
    description: "Роли, мульти-ИНН, клиентские пространства, ЭДО и портфельная аналитика создают рабочее место закупщика для агентства.",
    potentialImpact: {
      metric: "Кампании на активное агентство в месяц",
      range: "+0–1 РК/активное агентство в месяц",
      basis: "В текущей модели baseline — 2 РК; target 2027 — 4. Это продуктовая гипотеза, не обещание агентского GMV.",
    },
    overlap: {
      driverGroup: "Агентская повторяемость",
      overlapsWith: ["agency-commercial-loop", "reliable-execution"],
      rule: "GMV агентств оценивается целиком по сегменту; не суммировать workflow, цены и Fill Rate как независимые вклады.",
    },
    quarterlyPath: {
      Q1: "Нулевая точка и минимум ролей, клиентских пространств, документов.",
      Q2: "0–0,5 РК: повтор запуска без ручного ведения.",
      Q3: "0,5–1 РК: портфельный workflow и аналитика брендов.",
      Q4: "Проверить cost-to-serve и retention агентств до масштабирования.",
    },
  },
  {
    id: "agency-commercial-loop",
    title: "Агентский коммерческий контур",
    direction: "agency",
    primaryMetric: "CM% агентств",
    primaryMetricId: "take-rate",
    secondaryMetrics: ["Take Rate", "rebate", "стоимость поддержки"],
    quarter: "Q2",
    status: "Далее",
    evidence: "Допущение",
    sourceId: "sheets-unit-economics",
    threshold: "CM% контролируется отдельно от direct; rebate и документы не создают ручной учёт.",
    description: "White-label КП, правила rebate и отчётность портфеля удерживают агентства продуктом, экономикой и качеством сервиса, без account protection.",
    potentialImpact: {
      metric: "CM% агентского сегмента",
      range: "+0–2 п.п. после проверки rebate и cost-to-serve",
      basis: "Target модели — 15,9% CM; Take Rate остаётся отдельным ценовым рычагом и не равен CM%.",
    },
    overlap: {
      driverGroup: "Агентская повторяемость",
      overlapsWith: ["agency-workspace", "cm-controls"],
      rule: "Не суммировать продуктовый рост объёма с эффектом условий rebate, комиссии и поддержки.",
    },
    quarterlyPath: {
      Q1: "Развести Take Rate, GP и CM по агентствам; нулевая точка cost-to-serve.",
      Q2: "0–1 п.п.: правила rebate и документы в продукте.",
      Q3: "0–2 п.п.: контроль mix, скидок и поддержки.",
      Q4: "Пересмотреть условия по фактической марже и удержанию.",
    },
  },
  {
    id: "ugc-pilot",
    title: "Контролируемый UGC-пилот",
    direction: "ugc",
    primaryMetric: "Completion Rate",
    primaryMetricId: "ugc-gmv",
    secondaryMetrics: ["time-to-fill", "отмены", "CM заказа", "повторный заказ"],
    quarter: "Q3",
    status: "После доказательства",
    evidence: "Пилот",
    sourceId: "ugc-pilot-framework",
    threshold: "Пройдены ликвидность, права, модерация, отмены и положительная unit-экономика заказа.",
    description: "Каталог, бриф, права, приёмка и trust layer тестируются в marketplace-контуре. GMV и CM пилота не входят в base P&L.",
    potentialImpact: {
      metric: "Вклад UGC в base P&L",
      range: "0 до прохождения всех пилотных ворот",
      basis: "UGC — обязательный learning-пилот, но не источник финансового закрытия плана.",
    },
    overlap: {
      driverGroup: "UGC gates",
      overlapsWith: ["ugc-scale-gate"],
      rule: "Не включать pilot GMV/CM в Platform base и не суммировать с direct или agency.",
    },
    quarterlyPath: {
      Q1: "Протокол спроса, Supply, прав и ручного delivery.",
      Q2: "Подготовить измерение time-to-fill, отмен и CM заказа.",
      Q3: "Пилот: только наблюдаемый заказной контур.",
      Q4: "Решение продолжить / скорректировать / остановить.",
    },
  },
  {
    id: "ugc-scale-gate",
    title: "Решение о масштабировании UGC",
    direction: "ugc",
    primaryMetric: "CM заказа UGC",
    primaryMetricId: "ugc-gmv",
    secondaryMetrics: ["Supply liquidity", "доля ручного delivery", "повторные заказы"],
    quarter: "Q4",
    status: "После доказательства",
    evidence: "Пилот",
    sourceId: "ugc-pilot-framework",
    threshold: "Только после прохождения всех пилотных ворот; иначе — корректировка или остановка ставки.",
    description: "Marketplace не считается самостоятельным драйвером до доказательства ликвидности спроса, качества Supply, trust layer и compliance.",
    potentialImpact: {
      metric: "Вклад UGC в base P&L",
      range: "0; масштабирование не предполагается заранее",
      basis: "Положительный CM заказа — условие решения, а не обещанный финансовый эффект.",
    },
    overlap: {
      driverGroup: "UGC gates",
      overlapsWith: ["ugc-pilot"],
      rule: "Это gate пилота, а не отдельный источник роста; никаких дополнительных GMV/CM не прибавлять.",
    },
    quarterlyPath: {
      Q1: "Зафиксировать критерии stop/continue и базу сравнения.",
      Q2: "Проверить готовность data и compliance-контура.",
      Q3: "Собрать пилотные результаты без включения в base.",
      Q4: "Только решение по воротам, не финансовое обещание.",
    },
  },
  {
    id: "supply-reliability",
    title: "Надёжность Supply",
    direction: "supply",
    primaryMetric: "Supply Reliability",
    primaryMetricId: "supply-reliability",
    secondaryMetrics: ["SLA", "blogger reject", "время замены"],
    quarter: "Q1",
    status: "Сейчас",
    evidence: "Факт",
    sourceId: "sheets-weekly-2026",
    threshold: "Статусы доступности, стоп-тематики и SLA влияют на выбор и исполнение заявки.",
    description: "Рейтинг, календарь доступности, бот и правила реакции снижают вероятность отмены ещё до размещения в медиаплане.",
    potentialImpact: {
      metric: "Доля auto-timeout среди отмен",
      range: "−4–9 п.п. при сопоставимом потоке",
      basis: "Weekly-срез: 19% при цели 12%; промежуточный вывод ранжирования — около −4 п.п. timeout.",
    },
    overlap: {
      driverGroup: "Исполнение спроса",
      overlapsWith: ["reliable-execution", "supply-card-2"],
      rule: "Не считать снижение отмен отдельно от итогового Fill Rate: все изменения сходятся в один execution-driver.",
    },
    quarterlyPath: {
      Q1: "0–4 п.п.: SLA, статусы и правила реакции.",
      Q2: "4–9 п.п.: проверить замены и исключение молчунов.",
      Q3: "Удерживать эффект по сетям и тематикам.",
      Q4: "Пересобрать список причин и нормы SLA.",
    },
  },
  {
    id: "supply-card-2",
    title: "Карточка Supply 2.0 и Data Coverage",
    direction: "supply",
    primaryMetric: "Data Coverage",
    primaryMetricId: "data-coverage",
    secondaryMetrics: ["поиск → карточка", "карточка → корзина", "Unmet Supply Demand"],
    quarter: "Q2",
    status: "Далее",
    evidence: "Допущение",
    sourceId: "sheets-weekly-2026",
    threshold: "Telegram ≥80%; VK/MAX ≥50%; YouTube/TikTok ≥20% полного покрытия данных.",
    description: "Теги, форматы, цена, доступность, статистика, история, SLA, стоп-тематики и бенчмарки делают каталог пригодным для сравнения и замены.",
    potentialImpact: {
      metric: "Data Coverage Telegram",
      range: "+20–32 п.п. к порогу ≥80%",
      basis: "В weekly-срезе заполнение тегов 48% при цели 80%; baseline coverage должен быть унифицирован перед управленческим решением.",
    },
    overlap: {
      driverGroup: "Исполнение спроса",
      overlapsWith: ["demand-capture", "supply-reliability", "explainable-assistant"],
      rule: "Покрытие данных — enabling driver; его нельзя превращать в самостоятельную сумму GMV-эффектов.",
    },
    quarterlyPath: {
      Q1: "0–10 п.п.: модель данных и приоритетный каталог.",
      Q2: "10–20 п.п.: карточка 2.0, теги и статусы.",
      Q3: "20–32 п.п.: валидация качества и бенчмарки.",
      Q4: "Сохранять coverage только там, где он снижает неопределённость сделки.",
    },
  },
  {
    id: "events-and-definitions",
    title: "Единые события и определения",
    direction: "data",
    primaryMetric: "Доля ключевых метрик с contract",
    primaryMetricId: "data-coverage",
    secondaryMetrics: ["Data Coverage", "полнота cancellation reason", "сегментация"],
    quarter: "Q1",
    status: "Сейчас",
    evidence: "Факт",
    sourceId: "data-contract-2026",
    threshold: "Каждая ключевая метрика содержит период, сегмент, сеть, источник, формулу и evidence level.",
    description: "Сначала вводятся единые статусы, сегменты и причины отмен; только затем допускаются бенчмарки, ранжирование и рекомендации.",
    potentialImpact: {
      metric: "Ключевые метрики с явным contract",
      range: "от инвентаризации к 100% критических метрик",
      basis: "Это gate качества данных, а не самостоятельный финансовый эффект; baseline фиксируется в Q1.",
    },
    overlap: {
      driverGroup: "Data foundation",
      overlapsWith: ["supply-card-2", "explainable-assistant", "cm-controls"],
      rule: "Контракт является общим условием для других ставок; не добавлять его в их метрику как независимый эффект.",
    },
    quarterlyPath: {
      Q1: "Инвентаризация, статусы published и причина отмены.",
      Q2: "Контракты для retention, агентств и финансовых слоёв.",
      Q3: "Проверка качества данных до рекомендаций.",
      Q4: "Актуализация contract при решении о новых ставках.",
    },
  },
  {
    id: "explainable-assistant",
    title: "Объяснимые рекомендации",
    direction: "data",
    primaryMetric: "Доля рекомендаций с объяснением",
    primaryMetricId: "data-coverage",
    secondaryMetrics: ["ручная корректировка", "применение подборки", "ошибки рекомендаций"],
    quarter: "Q3",
    status: "После доказательства",
    evidence: "Пилот",
    sourceId: "data-contract-2026",
    threshold: "Есть data contracts, offline-проверка, уровень уверенности, объяснение и ручной override.",
    description: "Подборки похожих каналов, проверка совместимости ТЗ и рекомендации следующего действия не заменяют решение клиента и не обещают продажи.",
    potentialImpact: {
      metric: "Рекомендации с объяснением и ручным override",
      range: "0–80% покрытых сценариев после data gate",
      basis: "Сначала измеряется применимость и ошибка рекомендации; влияние на конверсию не заявляется без корректного сравнения.",
    },
    overlap: {
      driverGroup: "Data foundation",
      overlapsWith: ["supply-card-2", "demand-capture", "direct-workspace"],
      rule: "Не объявлять рекомендацию отдельным GMV-эффектом: её вклад проверяется внутри того же user journey.",
    },
    quarterlyPath: {
      Q1: "Нет ставки до data contracts и baseline ошибки.",
      Q2: "Offline-проверка, уровень уверенности и ручной override.",
      Q3: "0–40% сценариев: контролируемый пилот объяснений.",
      Q4: "40–80% только при отсутствии ухудшения качества и доверия.",
    },
  },
  {
    id: "cm-controls",
    title: "Раздельный контур Take Rate, GP и CM",
    direction: "commercial",
    primaryMetric: "CM%",
    primaryMetricId: "cm-rate",
    secondaryMetrics: ["Take Rate", "GP", "переменные расходы"],
    quarter: "Q2",
    status: "Далее",
    evidence: "Расчёт",
    sourceId: "sheets-portal-economics",
    threshold: "Take Rate, GP Margin и CM% показаны отдельными слоями в разрезе направления и модели оплаты.",
    description: "Комиссия, партнёрские выплаты, лояльность, ОРД и платёжные рельсы управляются как финансовые рычаги, а не как один процент маржи.",
    potentialImpact: {
      metric: "Доля direction-months с раздельными Take Rate / GP / CM",
      range: "от инвентаризации к 100% управляемых срезов",
      basis: "Это финансовый gate; +0–2 п.п. CM% возможны только как подтверждённый результат условий, а не как обещание контроля.",
    },
    overlap: {
      driverGroup: "Финансовая дисциплина",
      overlapsWith: ["agency-commercial-loop", "creator-reinvestment"],
      rule: "Не прибавлять ценовой, rebate и loyalty-эффекты: CM оценивается в едином scope и периоде.",
    },
    quarterlyPath: {
      Q1: "Инвентаризация переменных расходов и финансовых определений.",
      Q2: "Разделить слои по direct и агентствам.",
      Q3: "Проверить условия, rebate и loyalty на CM без двойного учёта.",
      Q4: "Обновить коридор и пороги из факта, не из инициатив.",
    },
  },
  {
    id: "creator-reinvestment",
    title: "Контур реинвестирования креаторов",
    direction: "commercial",
    primaryMetric: "Доля реинвестирования",
    primaryMetricId: "take-rate",
    secondaryMetrics: ["Fraud flags", "удержание креатора", "стоимость привлечения Supply"],
    quarter: "Q3",
    status: "После доказательства",
    evidence: "Пилот",
    sourceId: "commercial-pilots-2027",
    threshold: "+5% доступен только на внутренний баланс verified creator с лимитами, сроками и anti-self-buy контролями.",
    description: "Бонус превращает часть выплат в спрос внутри Platform, но не выводится и не допускает круговых сделок или фрода.",
    potentialImpact: {
      metric: "Допустимый бонус внутреннего баланса",
      range: "0–5% для verified creator; не cash-out",
      basis: "Пилот измеряется чистым эффектом после fraud controls, а не оборотом и не воздействует на base P&L заранее.",
    },
    overlap: {
      driverGroup: "Финансовая дисциплина",
      overlapsWith: ["cm-controls", "supply-reliability"],
      rule: "Не считать начисленный бонус ростом спроса или CM до проверки self-buy, круговых сделок и срока использования.",
    },
    quarterlyPath: {
      Q1: "Правила eligibility, anti-self-buy и сроков.",
      Q2: "Технический fraud-control и чистая база сравнения.",
      Q3: "0–5%: ограниченный пилот внутренних балансов.",
      Q4: "Решение по чистому эффекту после фрода и отмен.",
    },
  },
  {
    id: "microteams",
    title: "Микрокоманды и AI-DLC",
    direction: "shared",
    primaryMetric: "Problem-to-release",
    primaryMetricId: "level-1",
    secondaryMetrics: ["first impact", "качество релизов", "доля релизов с доказанным эффектом"],
    quarter: "Q1",
    status: "Сейчас",
    evidence: "Допущение",
    sourceId: "governance-model-2027",
    threshold: "Тот же R&D-бюджет, измеримо более короткий цикл «проблема → релиз → измерение».",
    description: "Техлид, 2–3 AI full-stack, 2–3 продуктовых контрибьютора, QA и DevOps образуют компактный контур проверки ценности.",
    potentialImpact: {
      metric: "Problem-to-release",
      range: "−20–40% времени при неизменном R&D-бюджете",
      basis: "Гипотеза организации; считать только после фиксации baseline, качества релиза и первого измеримого эффекта.",
    },
    overlap: {
      driverGroup: "Скорость обучения",
      overlapsWith: ["events-and-definitions"],
      rule: "Не переводить скорость выпуска в финансовый эффект без доказанного сдвига продуктового драйвера.",
    },
    quarterlyPath: {
      Q1: "Базовый замер цикла и состав микрокоманды.",
      Q2: "−0–20%: первые короткие циклы с quality gate.",
      Q3: "−20–40%: повторяемый контур проблема → релиз → измерение.",
      Q4: "Сравнить скорость, качество и долю релизов с доказанным эффектом.",
    },
  },
];

export const directionLabels: Record<InitiativeDirection, string> = {
  direct: "Прямой self-service",
  agency: "Агентская платформа",
  ugc: "UGC на платформе",
  supply: "Supply",
  data: "Данные",
  commercial: "Коммерческие модели",
  shared: "Общий контур",
};
