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
    talkTrack: "Начинаем с финансового факта октября 2026: GMV 2,462 млн ₽ и CM 0,384 млн ₽ в месяц. Затем показываем годовые цели трёх сценариев: ТБУ-1 — 8,1 млн ₽, реалистичный — 14,9 млн ₽, ТБУ-2 — 29,69 млн ₽ GMV в месяц. Март — первый ориентир марта Q1, а Q2–Q4 — плановая интерполяция выходного темпа до годовой цели; это не сумма эффектов отдельных фич.",
    founderQuestion: "Подтверждаем ли эту последовательность: факт → годовая цель → квартальный выходной темп как единый финансовый контракт?",
    sourceIds: ["sheets-unit-economics", "sheets-portal-economics", "direct-oct-2026", "retention-2026"],
  },
  {
    slideId: "q1-step-2",
    talkTrack: "Это квартальный рабочий контракт, а не прогноз отдельных фич. В верхнем ряду для каждого сценария зафиксированы целевые значения на конец 1Q27: Fill Rate, Retention/LT, CR первого депозита, GMV и CM. Ниже для каждого из трёх драйверов зафиксированы компоненты, проблема, Q1-решение и необходимое измерение. Известные потери Fill Rate указаны отдельно; компоненты Retention и CR без baseline остаются исследовательскими задачами, а не обещанным uplift.",
    founderQuestion: "Подтверждаем ли Q1 endpoint по каждому сценарию и набор измерений, который нужен для управления тремя драйверами?",
    sourceIds: ["sheets-unit-economics", "sheets-portal-economics", "direct-oct-2026", "retention-2026", "fill-rate-independent-2026"],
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
    talkTrack: "В переразмеченной зрелой independent-когорте count FR составляет 75,83%. Timeout — 16,52 п.п., отказ блогера — 5,83 п.п., остальные подтверждённые отмены — 1,82 п.п. Приоритетный пакет сначала предотвращает ненадёжный выбор через 30-дневную пессимизацию, positive reliability tag и reliability index около 10% в WOW Score; затем automatic overbooking восстанавливает остаток timeout/отказов. Рабочая гипотеза: +4,06 п.п. count FR до 79,89%; это не прогноз GMV/CM и не сумма четырёх независимых feature effects.",
    founderQuestion: "Подтверждаем ли Q1-пилот общего пакета надёжностного выбора + automatic overbooking и решение continue / adjust / stop по инкрементальному published rate?",
    sourceIds: ["fill-rate-independent-2026", "sheets-weekly-2026", "governance-model-2027"],
  },
  {
    slideId: "decisions",
    talkTrack: "После встречи должны быть зафиксированы границы Platform, приоритет Fill Rate и LT, gates роста Demand, условия Supply growth и нулевой base P&L для неподтверждённых опций. Затем проводится сверка baseline и сегментного портфеля.",
    founderQuestion: "Какие решения фиксируем сейчас, а какие возвращаем на пересмотр после получения baseline и когорт?",
    sourceIds: ["sheets-portal-economics", "governance-model-2027", "ugc-pilot-framework"],
  },
];
