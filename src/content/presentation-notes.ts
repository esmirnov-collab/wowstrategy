export type PresentationNote = {
  slideId: string;
  talkTrack: string;
  founderQuestion: string;
  sourceIds: string[];
};

/** Заметки спикера открываются только в панели презентации. */
export const presentationNotes: PresentationNote[] = [
  {
    slideId: "choice",
    talkTrack: "Platform включает direct self-service и агентскую платформу. Full Service и managed UGC не входят в её P&L. Полный цикл означает, что кампания проходит через продукт и подключённые сервисы, а не через постоянное ручное ведение.",
    founderQuestion: "Подтверждаем Platform-first как основу стратегии и границу Platform P&L?",
    sourceIds: ["platform-run-rate-2027", "ugc-pilot-framework"],
  },
  {
    slideId: "transition",
    talkTrack: "Начинаем с финансового baseline 4Q26: GMV 2,462 млн ₽ и CM 0,384 млн ₽ в месяц. Затем показываем годовые цели трёх сценариев: ТБУ-1 — 8,1 млн ₽, реалистичный — 14,9 млн ₽, ТБУ-2 — 29,69 млн ₽ GMV в месяц. Q1 — первый ориентир выходного темпа, а Q2–Q4 — плановая интерполяция до годовой цели; это не сумма эффектов отдельных фич.",
    founderQuestion: "Подтверждаем ли эту последовательность: факт → годовая цель → квартальный выходной темп как единый финансовый контракт?",
    sourceIds: ["sheets-unit-economics", "sheets-portal-economics", "direct-oct-2026", "retention-2026"],
  },
  {
    slideId: "q1-step-2",
    talkTrack: "Это квартальный рабочий контракт, а не прогноз отдельных фич. В верхнем ряду для каждого сценария зафиксированы целевые значения на конец 1Q27: Fill Rate, Retention/LT, CR первого депозита, GMV и CM. В Fill Rate оставлены только две подтверждённые проблемы — timeout и отказ блогера — и два последовательных решения. Их вклад показан в пунктах count FR и как ориентир GMV на масштабе реалистичного endpoint; финансовый эффект будет подтверждаться отдельно через GMV-weighted join. Компоненты Retention и CR без baseline остаются задачами измерения, а не обещанным uplift.",
    founderQuestion: "Подтверждаем ли Q1 endpoint по каждому сценарию и набор измерений, который нужен для управления тремя драйверами?",
    sourceIds: ["sheets-unit-economics", "sheets-portal-economics", "direct-oct-2026", "retention-2026", "fill-rate-independent-2026"],
  },
  {
    slideId: "retention-detail",
    talkTrack: "Это отдельный подробный экран Retention / LT. Baseline верхнего уровня — LT proxy 1,51; endpoint Q1 — 1,57 / 1,70 / 1,85. Вложенные baseline пока отсутствуют, поэтому не обещаем uplift от отдельных фич. В Q1 фиксируем event chain first deposit → first published ≤30 дней, closeout → next campaign и строгие RR2/RR3 без пропуска месяца. Только после общего cohort/date и customer ID появляется доказательная связь до повторного GMV и CM.",
    founderQuestion: "Подтверждаем ли строгий retention data contract и Q1-пакет first published, closeout и cohort dashboard как условие управления LT?",
    sourceIds: ["retention-2026", "data-contract-2026", "direct-oct-2026"],
  },
  {
    slideId: "first-deposit-detail",
    talkTrack: "Это отдельный подробный экран CR первого депозита. Baseline 4Q26 — 14,3%; endpoint Q1 — 17,1% / 19,0% / 24,2%. До появления baseline на шагах регистрации, campaign-ready, полного брифа, релевантности Supply и payment status нельзя складывать предполагаемые эффекты. В Q1 создаём event contract и устраняем только подтверждённые барьеры на пути до successful top-up.",
    founderQuestion: "Подтверждаем ли единый first-deposit event contract и Q1-порядок: измерить drop-off → подтвердить барьер → изменить путь?",
    sourceIds: ["direct-oct-2026", "data-contract-2026", "sheets-portal-economics"],
  },
  {
    slideId: "platform",
    talkTrack: "Заказчик, агентство и креатор используют общие статусы, расчёты, Supply, историю кампаний и данные. Это позволяет продуктировать сложность вместо роста ручных операций. Входящий поток Supply и активный Supply - разные показатели.",
    founderQuestion: "Подтверждаем ли единое ядро Platform для всех ролевых рабочих мест?",
    sourceIds: ["supply-inbound-2026", "data-contract-2026"],
  },
  {
    slideId: "segments",
    talkTrack: "Крупный Direct определяется influence-бюджетом от 1 млн ₽ в месяц. Остальной self-service использует упрощённый маршрут. Агентства работают через портфельный контур. До сегментной витрины число крупных клиентов не используется для подгонки ориентира 2027.",
    founderQuestion: "Подтверждаем ли двухуровневую сегментацию Direct для первой расчётной модели?",
    sourceIds: ["agency-model-2027", "data-contract-2026"],
  },
  {
    slideId: "economics-architecture",
    talkTrack: "Текущий коридор, ТБУ-1, ориентир 2027 и ТБУ-2 имеют разные статусы. Ориентир конца 2027 выведен от ТБУ, поэтому он проверяется через сегментный портфель и unit-экономику. Run-rate включённых гипотез не является целью.",
    founderQuestion: "Подтверждаем ли top-down логику: сначала финансовый порог и портфель, затем продуктовые драйверы и инициативы?",
    sourceIds: ["sheets-portal-economics", "sheets-unit-economics"],
  },
  {
    slideId: "readiness",
    talkTrack: "Широкий Demand не зависит от календарной даты. Он включается после согласованных порогов по исполнению, возвращаемости, CM, Supply/data и качеству событий в двух последовательных периодах.",
    founderQuestion: "Подтверждаем ли подход с gates вместо календарного расширения Demand?",
    sourceIds: ["direct-oct-2026", "retention-2026", "data-contract-2026", "governance-model-2027"],
  },
  {
    slideId: "drivers",
    talkTrack: "Fill Rate переводит Gross Bookings в published GMV. Возвращаемость и LT определяют повторный CM. LTV рассчитывается по CM когорты; до построения зрелых когорт расчётный LT не называется наблюдаемым LT.",
    founderQuestion: "Подтверждаем ли, что LTV - итоговый показатель, а основное управление идёт через Fill Rate, retention, LT и CM?",
    sourceIds: ["direct-oct-2026", "retention-2026", "data-contract-2026"],
  },
  {
    slideId: "initiatives",
    talkTrack: "Это подробное дерево Fill Rate только для Q1. По умолчанию открыт реалистичный сценарий: mature independent count FR 75,83%, timeout 16,52 п.п. и отказ блогера 5,83 п.п. Reliability selection предотвращает 7% пространства timeout и отказа, или +1,56 п.п.; automatic overbooking восстанавливает 12% остатка, или +2,49 п.п. Вместе это +4,06 п.п. до 79,89% count FR. Во вкладках ТБУ-1 и ТБУ-2 меняются только нормы prevention/recovery и ожидаемый Q1-сдвиг. Count FR не приравнивается к финансовому FR: доказательство к GMV — GMV-weighted join по order/campaign, затем финансовый Fill Rate и GMV endpoint.",
    founderQuestion: "Подтверждаем ли Q1-пилот reliability selection + automatic overbooking и обязательный GMV-weighted join как критерий continue / adjust / stop?",
    sourceIds: ["fill-rate-independent-2026", "sheets-weekly-2026", "governance-model-2027"],
  },
  {
    slideId: "decisions",
    talkTrack: "После встречи должны быть зафиксированы границы Platform, приоритет Fill Rate и LT, gates роста Demand, условия Supply growth и нулевой base P&L для неподтверждённых опций. Затем проводится сверка baseline и сегментного портфеля.",
    founderQuestion: "Какие решения фиксируем сейчас, а какие возвращаем на пересмотр после получения baseline и когорт?",
    sourceIds: ["sheets-portal-economics", "governance-model-2027", "ugc-pilot-framework"],
  },
];
