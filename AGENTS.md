# Инструкция для ИИ-агента: WOWBlogger Platform Strategy

## Сначала прочитайте

1. `README.md` — запуск и карта проекта;
2. `docs/08_AGENT_HANDOFF.md` — порядок безопасного изменения;
3. `docs/03_STRATEGY_AND_METRICS.md` и `docs/04_DATA_CONTRACTS.md` — смысл чисел и метрик;
4. соответствующий файл из `src/content/` до редактирования страницы.

## Быстрый безопасный цикл

```bash
npm ci
npm run verify
npm run dev
```

Перед завершением любой задачи обязательно выполнить:

```bash
npm run verify
```

После изменения critical UI, breakpoint-ов, `/present`, `/appendix`, React Flow или print-стилей дополнительно выполнить:

```bash
npm run test:qa
```

Для первого browser QA на новой машине нужен `npx playwright install chromium`; на Linux без библиотек Chromium — `npx playwright install-deps chromium`.

## Неподвижные стратегические правила

- Platform P&L = direct self-service + агентская платформа + UGC marketplace только после пилотных ворот.
- Full Service и managed UGC не включать в GMV/GP/CM Platform и не считать перевод клиента в managed успехом Platform.
- UGC marketplace — gated upside; его базовый вклад в P&L равен нулю до проверки unit-экономики.
- Не использовать x-мультипликаторы в narrative. Использовать текущую базу, ТБУ Уровня 1, целевой выходной темп и ТБУ Уровня 2.
- Take Rate, GP Margin и CM% — разные показатели. Не объединять их в один процент.
- Adjusted GP — только слой сверки с утверждённым финансовой функцией каталогом корректировок; до этого он не заменяет GP/CM, не входит в пороги Platform и не является продуктовым KPI.
- Не строить обещание гарантированных продаж, автономного запуска кампаний или black-box выбора «лучшего блогера». 
- Частота РК на клиента — результат исследования, а не формула из непроверенных множителей.
- Retention показывать как Activity Retention и Cash Retention; churn раскрывать причинами.
- Unmet Supply Demand — отрицательный фактор Demand ARPU.
- Agency Workspace удерживает агентства продуктом, экономикой и качеством, без account protection.
- Русский язык — основной; английские аббревиатуры допустимы для общеупотребимых метрик и технологий.

## Правила кода и контента

- Не зашивайте финансовые числа, формулы или стратегические предпосылки в `src/app/**` и `src/components/**`.
- Меняйте соответствующий `src/content/*.ts`; JSX должен только отображать данные.
- Сохраняйте тип `Evidence`: `Факт`, `Расчёт`, `Допущение`, `Пилот`.
- Каждая новая инициатива должна иметь `primaryMetricId`, который существует в `src/content/metrics.ts`, и `sourceId`, который существует в `src/content/evidence-registry.ts`.
- Каждая ключевая метрика и финансовый/сетевой факт должны ссылаться на `sourceId` из evidence registry.
- Если создаёте новую метрику, добавьте узел, формулу, evidence, `sourceId`, риски и связи `metricEdges`.
- Если создаёте экран `/present`, одновременно добавьте одну заметку спикера в `src/content/presentation-notes.ts` с вопросом фаундеру и существующими `sourceIds`.
- Если меняете Platform P&L или допущения, синхронно обновите `README.md`, `docs/03_STRATEGY_AND_METRICS.md`, `docs/04_DATA_CONTRACTS.md` и затронутый content-файл.
- Используйте существующие токены `--wb-*` из `src/app/globals.css`; не добавляйте внешние CDN.
- Не обновляйте версии Next.js/React и не меняйте `next.config.ts` без явной необходимости и проверки `npm run verify`.

## Что уже реализовано

- все основные страницы маршрутов;
- Zod-валидация content-файлов, связей `initiative → metric` и evidence registry через `npm run validate:content`;
- React Flow-дерево метрик с query deep-link `?metric=<id>`;
- фильтры инициатив: evidence на страницах направлений и направление / квартал / evidence в `/roadmap`;
- интерактивные сегменты экономики и портфель сетей;
- `/present` с 12 экранами, клавиатурой, fullscreen, `?slide=<1..12>`, маршрутом и speaker notes/source cards; mobile-версии кнопок маршрута и заметок доступны без клавиатуры;
- print-базовые стили и Playwright QA (desktop 1440 px, mobile iPhone 13, PDF `/appendix`).

## Что пока не реализовано

- live-подключение к DWH;
- полноценные PDF/PPTX export routes;
- авторизация, редактор стратегии и внешнее API.
