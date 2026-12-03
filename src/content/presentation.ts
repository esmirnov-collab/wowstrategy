export type PresentationSlide = {
  id: string;
  kicker: string;
  title: string;
  statement: string;
  points: string[];
  href: string;
  detailLabel: string;
  accent: "teal" | "purple" | "orange";
  /** Архивный экран временно исключён из тактической Q1-презентации. */
  hidden?: boolean;
};

/**
 * Архив предыдущей стратегической защиты.
 * В текущей тактической Q1-презентации показываются только экраны без hidden.
 */
export const presentationSlides: PresentationSlide[] = [
  {
    id: "choice",
    hidden: true,
    kicker: "01 / Стратегический выбор",
    title: "WOWBlogger - платформа полного цикла работы с influence-маркетингом.",
    statement: "Platform объединяет спрос, Supply, транзакцию, данные и доверие. Рабочие места заказчика, агентства и креатора используют одно ядро.",
    points: ["Платформенное ядро - первично", "Полный цикл не равен Full Service", "Новые сервисы усиливают кампанию"],
    href: "/",
    detailLabel: "Открыть стратегическую страницу",
    accent: "teal",
  },
  {
    id: "transition",
    kicker: "Шаг 1 / Q1: три сценария от baseline 4Q26 к цели",
    title: "Baseline 4Q26 → квартальные ориентиры → годовая цель: три сценария и ровно три рычага в каждом.",
    statement: "Это тактическое квартальное планирование, а не стратегия. Для каждого сценария одинаково видны baseline 4Q26, ориентиры на конец каждого квартала, годовая цель и вклад Fill Rate, Retention/LT и CR нового клиента в первый депозит.",
    points: ["Единый baseline 4Q26", "Три сценария: ТБУ-1 / реалистичный / ТБУ-2", "Только Fill Rate, Retention/LT и CR первого депозита"],
    href: "/economics",
    detailLabel: "Открыть расчётную модель",
    accent: "orange",
  },
  {
    id: "q1-step-2",
    kicker: "Шаг 2 / Q1: целевые сдвиги и управляемые составляющие",
    title: "В Q1 меняем только три драйвера: фиксируем конечные значения, декомпозируем проблемы и привязываем к решениям.",
    statement: "Верхний ряд показывает квартальные сценарии от baseline 4Q26 к концу 1Q27. Fill Rate разложен на две подтверждённые проблемы и два Q1-решения с ориентиром масштаба GMV; для Retention/LT и CR baseline составляющих ещё создаётся — это задачи измерения, не придуманный эффект.",
    points: ["Q1 endpoint для ТБУ-1 / реалистичного / ТБУ-2", "Только Fill Rate, Retention/LT и CR первого депозита", "Компонент → проблема → Q1-решение → измерение"],
    href: "/metric-tree",
    detailLabel: "Открыть дерево метрик",
    accent: "teal",
  },
  {
    id: "initiatives",
    kicker: "Шаг 3 / Q1: Fill Rate — потери, механизм, проверка",
    title: "Fill Rate в Q1: дерево потерь, два последовательных решения и доказательная связь к GMV.",
    statement: "По умолчанию открыт реалистичный Q1-сценарий; ТБУ-1 и ТБУ-2 переключаются вкладками. Дерево показывает текущие вложенные метрики и ожидаемый сдвиг от reliability selection и automatic overbooking. Это не является финансовым обещанием: ожидаемый эффект не складывается из независимых фич, а переход к финансовому Fill Rate и GMV требует GMV-weighted join.",
    points: ["Current: 75,83% mature independent count FR", "Сценарий: selection → recovery остатка → count FR", "Доказательство: GMV-weighted join → Fill Rate → GMV"],
    href: "/supply",
    detailLabel: "Открыть Supply-контур",
    accent: "orange",
  },
  {
    id: "retention-detail",
    kicker: "Шаг 4 / Q1: Retention / LT — события, когорта, повторный запуск",
    title: "Retention / LT в Q1: сначала фиксируем строгую когорту и события, затем управляем повторным запуском.",
    statement: "В Q1 не приписываем численный uplift отдельным функциям без baseline вложенных метрик. Экран связывает события first published, closeout и строгую когортную цепочку с endpoint Retention / LT и повторным GMV.",
    points: ["4Q26: LT proxy 1,51", "Q1 endpoint: 1,57 / 1,70 / 1,85", "Вложенные baseline — обязательный Q1 data contract"],
    href: "/metric-tree",
    detailLabel: "Открыть дерево Retention",
    accent: "purple",
  },
  {
    id: "first-deposit-detail",
    kicker: "Шаг 5 / Q1: CR первого депозита — путь, события, проверка",
    title: "CR первого депозита в Q1: разбираем путь нового клиента до successful top-up и не приписываем uplift без baseline.",
    statement: "Вложенная воронка регистрации, готовности кампании, полного брифа, выбора Supply и оплаты получает единые события. До этого Q1 endpoint CR — контракт управления, а не сумма эффектов решений.",
    points: ["4Q26: CR первого депозита 14,3%", "Q1 endpoint: 17,1% / 19,0% / 24,2%", "Успешный top-up → Gross Bookings → Fill Rate → GMV"],
    href: "/data",
    detailLabel: "Открыть data contract",
    accent: "teal",
  },
  {
    id: "platform",
    hidden: true,
    kicker: "05 / Механика Platform",
    title: "Одно ядро Platform обслуживает разные роли и накапливает ликвидность, данные и доверие.",
    statement: "Разные сегменты используют общий контур кампании: от цели и выбора Supply до published-размещения, результата и повторного запуска.",
    points: ["Ликвидность", "Данные", "Доверие и повторяемость"],
    href: "/supply",
    detailLabel: "Открыть Supply-контур",
    accent: "purple",
  },
  {
    id: "segments",
    hidden: true,
    kicker: "06 / Сегменты и ценность",
    title: "Сегменты используют одно ядро, но получают разную глубину рабочего процесса.",
    statement: "Крупный Direct, остальной self-service, агентства и креаторы не конкурируют между собой: они используют разные поверхности одного продукта.",
    points: ["Больше результата или дохода", "Меньше времени и затрат", "Меньше рисков и неопределённости"],
    href: "/agencies",
    detailLabel: "Открыть Agency Workspace",
    accent: "teal",
  },
  {
    id: "economics-architecture",
    hidden: true,
    kicker: "07 / Экономическая архитектура",
    title: "Финансовая траектория строится от ТБУ и сегментного портфеля, а не от суммы инициатив.",
    statement: "Top-down ориентир проверяется через Direct и агентства, их GMV, CM%, cost-to-serve и фактические продуктовые драйверы. UGC в base plan равен нулю.",
    points: ["Текущий коридор", "ТБУ-1 и ТБУ-2", "Ориентир 2027 - гипотеза от ТБУ"],
    href: "/economics",
    detailLabel: "Открыть экономику Platform",
    accent: "purple",
  },
  {
    id: "readiness",
    hidden: true,
    kicker: "08 / Готовность к масштабированию",
    title: "Широкий рост Demand включается по показателям готовности Platform, а не по календарю.",
    statement: "До расширения Demand должны быть подтверждены реализуемость первой кампании, возвращаемость, CM, Supply/data readiness и качество измерения.",
    points: ["Два последовательных периода", "Без ухудшения CM", "Без роста ручного спасения"],
    href: "/governance",
    detailLabel: "Открыть контур управления",
    accent: "orange",
  },
  {
    id: "drivers",
    hidden: true,
    kicker: "09 / Ключевые рычаги",
    title: "Fill Rate реализует созданный спрос; возвращаемость и LT создают LTV и устойчивый CM.",
    statement: "Fill Rate влияет на уже созданный спрос. Activity Retention, Cash Retention и LT определяют, станет ли CM первой кампании повторным CM когорты.",
    points: ["Gross Bookings × Fill Rate", "GMV × CM%", "CM когорты, а не абстрактный множитель"],
    href: "/metric-tree",
    detailLabel: "Открыть дерево метрик",
    accent: "teal",
  },
  {
    id: "decisions",
    hidden: true,
    kicker: "10 / Решения фаундеров",
    title: "Решения на ближайший период относятся к границе Platform, последовательности роста и условиям остановки ставок.",
    statement: "Следующий шаг - подтвердить baseline, когорты и сегментный портфель; после этого уточнить численные gates и обновить единый источник экономики.",
    points: ["Граница Platform P&L", "Fill Rate и LT как приоритеты", "Base plan отдельно от опций"],
    href: "/appendix",
    detailLabel: "Открыть определения и источники",
    accent: "teal",
  },
];
