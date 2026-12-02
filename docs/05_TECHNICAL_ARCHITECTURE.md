# Техническая архитектура MVP - актуальное состояние

## 1. Стек

```text
Next.js 16 (App Router, TypeScript)
React 19
Tailwind CSS 4
shadcn/ui + Base UI
React Flow (@xyflow/react) - дерево метрик
Recharts - пороги GMV
Lucide - иконки
ESLint - статическая проверка
```

Node.js: `20.20+`; точная воспроизводимость обеспечивается `package-lock.json` и `npm ci`.

Zod подключён для runtime-проверки content-модели. `npm run validate:content` проверяет формы данных, уникальность ID, связи `initiative → metric`, ссылки на evidence registry, маршруты `/present`, базовые финансовые инварианты и полноту раздельных финансовых определений (Gross Bookings, GMV, Take Rate, GP, Adjusted GP, CM, CM%). TypeScript и production build остаются вторым уровнем проверки.

## 2. Почему Next.js

- один Node.js-проект для портала, будущих export routes и возможного read-only data adapter;
- App Router даёт изолированные экраны стратегии и полноэкранный presentation mode;
- statically prerendered routes ускоряют локальный запуск и упрощают передачу проекта;
- архитектура позволяет позднее добавить PDF через Playwright и PPTX через PptxGenJS из тех же content-файлов.

## 3. Фактическая структура проекта

```text
src/
  app/
    page.tsx                         Главная
    economics/page.tsx                Пороги, финансовые определения и интерактивные сегменты
    metric-tree/page.tsx              Страница дерева
    direct/page.tsx                   Direct diagnosis
    agencies/page.tsx                 Agency Workspace
    ugc-platform/page.tsx             UGC gates
    supply/page.tsx                   Портфель сетей
    data/page.tsx                     Data foundation
    commercial-models/page.tsx        Модели оплаты
    roadmap/page.tsx                  Q1-Q4
    governance/page.tsx               Ритмы управления
    appendix/page.tsx                 Определения
    present/page.tsx                  Режим защиты
  components/
    layout/                           Sidebar, header, app chrome
    charts/                           Пороги, воронка, причины отмен
    metric-tree/                      React Flow canvas
    presentation/                     Клавиатурная навигация слайдов
    strategy/                         Карточки, evidence, filters, explorers
    ui/                               shadcn/Base UI primitives
  content/
    finance.ts                        Пороги, финансовые определения, финансовые факты и сеть
    metrics.ts                        Узлы и связи дерева
    initiatives.ts                    Metric contracts инициатив
    strategy-pages.ts                 Narrative-данные страниц
    presentation.ts                   12 экранов защиты
    presentation-notes.ts             Заметки спикера, вопросы фаундера, source IDs
    evidence-registry.ts              Источники, периоды и ограничения
    navigation.ts                     Меню и метаданные
  lib/
    content-schemas.ts                Zod-схемы content-модели
  app/globals.css                     Дизайн-токены и print base
scripts/
  validate-content.ts                 Runtime-проверка данных и ссылок
```

## 4. Контент как единый источник данных

Финансовые значения, metric contracts, портфель сетей и narrative должны жить в `src/content/*`, а не в `src/app/*` и не в компонентах.

### Связи данных

```text
initiatives.primaryMetricId
→ metrics.metricNodes.id
→ /metric-tree?metric=<id>
→ выбранный узел и detail panel

finance / metrics / initiatives .sourceId
→ evidence-registry.ts
→ период, источник, coverage и ограничение
```

Каждая инициатива содержит:

```ts
type Initiative = {
  id: string;
  title: string;
  direction: 'direct' | 'agency' | 'ugc' | 'supply' | 'data' | 'commercial' | 'shared';
  primaryMetric: string;
  primaryMetricId: string;
  secondaryMetrics: string[];
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  status: 'Сейчас' | 'Далее' | 'После доказательства';
  evidence: 'Факт' | 'Расчёт' | 'Допущение' | 'Пилот';
  sourceId: string;                  // ID из evidence-registry.ts
  threshold: string;
  description: string;
};
```

## 5. Интерактивность

### Дерево метрик

React Flow работает в read-only режиме:

- canvas масштабируется и панорамируется;
- узлы не перетаскиваются, чтобы сохранялась согласованная причинная композиция;
- клик выбирает узел и синхронизирует `?metric=<id>` в URL;
- deep-link из инициативы выбирает соответствующий узел после загрузки;
- detail panel показывает определение, формулу, current, target, инициативы и риски.

### Управленческие переключатели

- `/economics`: Direct / Агентства / UGC;
- `/supply`: Telegram, VK, MAX, YouTube, TikTok, Дзен, ОК;
- страницы направлений: evidence filter `Все / Факт / Расчёт / Допущение / Пилот`;
- `/roadmap`: единый filter направления, квартала и evidence для всего портфеля;
- `/present`: `←`, `→`, `F`, `Esc`, `M` (маршрут), `N` (заметки спикера), кнопки и `?slide=N`; заметки показывают talk track, вопрос фаундеру и source cards.

## 6. Графики и табличные альтернативы

| Компонент | Страница | Источник данных | Альтернатива |
|---|---|---|---|
| `ThresholdChart` | `/`, `/economics` | `financialThresholds` | Metric cards |
| `FunnelChart` | `/direct` | `currentFunnel` | Числа в диаграмме и текст диагноза |
| `CancellationChart` | `/direct` | `cancellationReasons` | Карточки причин |
| `NetworkPortfolioExplorer` | `/supply` | `networkPortfolio` | Полная таблица сетей |
| `MetricTreeCanvas` | `/metric-tree` | `metricNodes`, `metricEdges` | Detail panel и приложения |

## 7. Локальная разработка

```bash
npm ci
npm run verify
npm run dev
```

- `npm run validate:content` = Zod-проверка данных и связей;
- `npm run verify` = content validation + ESLint + production build;
- `npm run dev:lan` слушает `0.0.0.0`;
- `npm run start` запускает уже собранную production-версию;
- подробности: [`09_LOCAL_RUNBOOK.md`](09_LOCAL_RUNBOOK.md).

`next.config.ts` содержит `allowedDevOrigins` для текущего Arena preview host. Для localhost это не влияет. При переносе в новый sandbox ориентируйтесь на точное предупреждение Next.js и runbook.

## 8. Отложенный export-контур

### PDF

- расширить текущие print-стили; Chromium PDF уже проверяется через Playwright QA;
- добавить поддерживаемый `/api/export/pdf` route;
- подготовить статическую SVG-версию canvas;
- выводить дату, версию стратегии и evidence registry в footer.

### PPTX

- создать `SlideDefinition` поверх `src/content/presentation.ts`;
- использовать PptxGenJS;
- строить таблицы и графики из тех же источников, что интерфейс;
- не копировать числа в отдельный набор слайдов.

Эти пункты - дизайн следующего этапа, а не реализованные функции.
