# Handoff для локальной работы и ИИ-агента

## 1. Цель проекта

`wowblogger-platform-strategy` - статический Next.js-портал для обсуждения стратегии WOWBlogger Platform. Он не подключён к production-данным и не запускает кампании. Текущий временный source of truth экономики - contract-вкладка `portal_economics` в Google Sheets; в репозитории используется проверенный snapshot без browser-доступа к таблице. Его задача - хранить одну согласованную модель финансовых порогов, метрик, инициатив и решений.

Основной пользователь проходит `/present`, затем при споре переходит к `/economics`, `/metric-tree` или странице направления.

## 2. Текущее состояние

### Реализовано

- 13 статических App Router-маршрутов;
- top-down финансовые пороги, unit-экономика направлений и отдельная sensitivity run-rate включённых гипотез;
- React Flow-дерево причинных метрик;
- deep-link: инициатива → `/metric-tree?metric=<metricId>`;
- интерактивный выбор сегмента Platform на `/economics`;
- интерактивный выбор сети на `/supply`;
- фильтры инициатив: evidence на страницах направлений и направление / квартал / evidence в общем портфеле `/roadmap`;
- 12-экранный `/present` с клавиатурой, полноэкранным режимом, маршрутом, заметками спикера/source cards и `?slide=N`;
- сценарий защиты для спикера в `docs/11_PRESENTATION_SPEAKER_GUIDE.md`;
- Zod-валидация content-файлов, sourceId-ссылок и связей инициатив/метрик;
- evidence registry, доступный в `/appendix` и в panel дерева метрик;
- Playwright browser/print QA: desktop critical flow (1440 px), mobile layout (iPhone 13) и Chromium PDF `/appendix`;
- документация, локальный runbook и production build.

### Намеренно не реализовано

- DWH/API и live-дашборд;
- авторизация, редактирование стратегии в браузере;
- PDF/PPTX export routes;

## 3. Первый запуск

```bash
nvm use             # если установлен nvm; .nvmrc указывает Node 20
npm ci
npm run verify
npm run dev
```

Откройте `http://localhost:3000`.

Не используйте `npm install`, если нет задачи сознательно обновить зависимость. Для воспроизводимой установки используйте `npm ci` и версионируйте изменения `package-lock.json` вместе с `package.json`.

## 4. Карта исходников

```text
src/app/                         Маршруты; отображение, но не источник финансовых данных
src/components/layout/           App shell и навигация
src/components/strategy/         Карточки, фильтры инициатив, интерактивные сегменты/сети
src/components/metric-tree/      React Flow canvas и detail panel
src/components/presentation/     Клиентская навигация режима защиты
src/components/charts/           Пороговый график, воронка, отмены
src/content/finance.ts           Пороги, source contract Google Sheets, sensitivity, определения, unit-экономика, funnel, сети
src/content/metrics.ts           Узлы, рёбра, формулы и риски дерева
src/content/initiatives.ts       Инициативы, metric ID, диапазон драйвера, пересечения, квартальный путь, evidence, gate
src/content/strategy-pages.ts    Смысловые блоки остальных экранов
src/content/presentation.ts      Двенадцать экранов режима защиты
src/content/presentation-notes.ts Заметки спикера, вопросы и source IDs
src/content/evidence-registry.ts Источники, периоды, coverage и ограничения
src/content/navigation.ts        Меню и метаданные
src/lib/content-schemas.ts       Zod-схемы content-модели
scripts/validate-content.ts      Runtime-проверка данных и ссылок
tests/e2e/portal.desktop.spec.ts Desktop flows, deep-link, presentation и print/PDF QA
tests/e2e/portal.mobile.spec.ts  iPhone 13 layout и presentation notes
playwright.config.ts             Chromium projects и изолированный production server для QA
src/app/globals.css              Токены `--wb-*` и базовые print-правила
```

## 5. Безопасное изменение стратегии

### Изменить финансовый порог или цифру портфеля

1. Найти значение в `src/content/finance.ts`.
2. Обновить отображаемую строку и числовое поле, если оно используется графиком: например, `gmv` и `gmvValue`.
3. Проверить связанные narrative-тексты в `src/content/strategy-pages.ts` и `/present`.
4. Привязать или обновить `sourceId` из `src/content/evidence-registry.ts`; период, evidence level и coverage должны оставаться согласованными.
5. Если меняется определение GMV, GP, Adjusted GP, CM, CM% или Take Rate, одновременно обновить `financialMetricContracts`. Не использовать Adjusted GP вместо GP/CM, пока финансовая функция не утвердит каталог корректировок.
6. Запустить `npm run validate:content`, затем `npm run verify`.

### Добавить инициативу

1. Добавить сущность в `src/content/initiatives.ts`.
2. Заполнить: `id`, направление, `primaryMetric`, **существующий** `primaryMetricId`, вторичные метрики, квартал, статус, evidence, **существующий** `sourceId`, порог, `potentialImpact`, `overlap` и все четыре шага `quarterlyPath`.
3. Диапазон описывает сдвиг драйвера, а не финансовое обещание. Явно укажите overlap group и не суммируйте инициативы, воздействующие на один Fill Rate, Retention или CM.
4. Карточка автоматически появится на странице направления; проверьте deep-link.

### Добавить метрику

1. Добавить узел в `metricNodes` (`src/content/metrics.ts`): определение, current, target, formula, evidence, `sourceId`, initiatives, risks.
2. Добавить его позицию в `positions` внутри `metric-tree-canvas.tsx`.
3. Добавить корректные причинные связи в `metricEdges`.
4. Добавить `primaryMetricId` у связанной инициативы.
5. Проверить `/metric-tree?metric=<id>`.

### Добавить сеть или изменить портфель

1. Изменить `networkPortfolio` в `src/content/finance.ts`.
2. Указать решение и фокус, не только финансовую цифру.
3. Проверить интерактивный переключатель и таблицу на `/supply`.
4. Не смешивать direct + agency с managed-направлениями.

### Добавить экран защиты

1. Добавить объект в `presentationSlides` (`src/content/presentation.ts`).
2. Указать корректный `href` для перехода к деталям.
3. Добавить одну связанную запись в `presentation-notes.ts`: talk track, вопрос фаундеру и существующие source IDs.
4. Обновить описание количества экранов в `README.md`, `AGENTS.md` и `docs/02_INFORMATION_ARCHITECTURE.md`.
5. Проверить `/present`, стрелки, `M`, `N` и `?slide=N`.

## 6. Обязательная проверка

```bash
npm run validate:content
npm run lint
npm run build
# или одной командой
npm run verify
```

Минимальный smoke-test после изменения интерфейса:

```bash
npm run dev
# затем проверить /, /economics, /metric-tree, /direct, /supply, /present
```

Если менялись critical UI, breakpoint-ы, `/present`, `/appendix`, React Flow или print-стили, дополнительно запустите browser QA:

```bash
npx playwright install chromium # один раз после npm ci на новой машине
npm run test:qa
```

На Linux без библиотек Chromium может понадобиться `npx playwright install-deps chromium`. Не включайте `test-results/` и `playwright-report/` в продуктовые артефакты: это результаты последнего локального прогона.

Критичные URL для проверки связей:

```text
/metric-tree?metric=fill-rate
/metric-tree?metric=retention
/present?slide=5
```

## 7. Правила стратегии, которые нельзя нарушать

- Platform не включает Full Service и managed UGC в свои GMV/GP/CM.
- UGC marketplace - gated upside; его `base P&L = 0` до доказательства unit-экономики.
- Direct и agency показываются раздельно; agency имеет отдельный CM и cost-to-serve.
- Take Rate ≠ GP Margin ≠ CM%.
- Gross Bookings = top-ups; GMV признаётся при публикации. Gross Bookings и GMV не смешиваются.
- Retention - два показателя: Activity и Cash; churn раскрывается причинами.
- Невосполненный спрос на Supply - отрицательный фактор Demand ARPU.
- ИИ может объяснять, рекомендовать и помогать; не должен обещать гарантию продаж, автономный запуск или black-box решение.

Полный список - в корневом `AGENTS.md`.

## 8. Следующие безопасные шаги

1. Расширение evidence registry до конкретных DWH datasets после их согласования.
2. Контентная модель `SlideDefinition` и print-страницы как подготовка к PDF/PPTX.
3. Адаптер read-only для DWH после согласования data contracts.

Не начинайте пункты 2-3 без отдельного решения о scope и источнике данных.
