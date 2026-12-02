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
    talkTrack: "Текущая проблема состоит из двух частей: часть созданного спроса не доходит до published-размещений, а расчётный LT остаётся меньше двух месяцев. Последовательность работы - Fill Rate, возвращаемость, затем широкий Demand.",
    founderQuestion: "Подтверждаем ли Fill Rate и возвращаемость как два ближайших управленческих рычага?",
    sourceIds: ["direct-oct-2026", "retention-2026"],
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
    talkTrack: "На экране показаны укрупнённые пакеты. Их диапазоны относятся к драйверам. Инициативы с общей overlap group проверяются на одном metric contract и не суммируются в обещание GMV или CM.",
    founderQuestion: "Подтверждаем ли quarterly gates и правило continue / adjust / stop для каждой ставки?",
    sourceIds: ["sheets-weekly-2026", "sheets-portal-economics", "governance-model-2027", "ugc-pilot-framework"],
  },
  {
    slideId: "decisions",
    talkTrack: "После встречи должны быть зафиксированы границы Platform, приоритет Fill Rate и LT, gates роста Demand, условия Supply growth и нулевой base P&L для неподтверждённых опций. Затем проводится сверка baseline и сегментного портфеля.",
    founderQuestion: "Какие решения фиксируем сейчас, а какие возвращаем на пересмотр после получения baseline и когорт?",
    sourceIds: ["sheets-portal-economics", "governance-model-2027", "ugc-pilot-framework"],
  },
];
