# WOWBlogger Platform Strategy 2027

Внутренний интерактивный стратегический портал WOWBlogger Platform. Это не публичный маркетинговый сайт и не BI-система: портал связывает финансовые пороги, дерево метрик, продуктовые инициативы, квартальные решения и полноэкранный режим защиты.

**Статус MVP:** содержательные разделы, интерактивные фильтры, deep-link между инициативой и метрикой, портфель сетей, evidence registry, Zod-проверка контента и режим `/present` реализованы. Текущий source of truth экономики - контрактная вкладка `portal_economics` в Google Sheets; портал использует проверенный snapshot, а live-витрина Metabase остаётся следующим этапом. PDF/PPTX-экспорт также остаётся следующим этапом.

## Быстрый старт локально

### Требования

- Node.js `20.20+` (проверено на `20.20.2`);
- npm `10+`;
- Git - рекомендуется для сохранения собственных изменений.

Нет `.env`, внешней базы данных и обязательных API-ключей: MVP полностью запускается из репозитория.

```bash
# 1. Клонировать или скопировать проект
cd wowblogger-platform-strategy

# 2. Установить ровно зафиксированные зависимости
npm ci

# 3. Проверить код и production-сборку
npm run verify

# 4. Запустить режим разработки
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Для проверки с другого устройства в локальной сети:

```bash
npm run dev:lan
```

Для локального production-запуска:

```bash
npm ci
npm run build
npm run start
# либо npm run start:lan
```

## Команды

| Команда | Назначение |
|---|---|
| `npm ci` | Чистая установка по `package-lock.json` |
| `npm run dev` | Режим разработки на localhost |
| `npm run dev:lan` | Режим разработки на `0.0.0.0` |
| `npm run validate:content` | Zod-проверка content-файлов, связей метрик и evidence registry |
| `npm run test:qa` | Playwright: browser critical flows, mobile layout и print/PDF QA |
| `npm run lint` | ESLint |
| `npm run build` | Production TypeScript + Next.js build |
| `npm run verify` | Обязательная проверка: content validation + lint + build |
| `npm run start` | Локальный запуск production-сборки |
| `npm run start:lan` | Production-сборка, доступная в LAN |

## Карта портала

| Маршрут | Содержание |
|---|---|
| `/` | Стратегический тезис, финансовые пороги, направления Platform |
| `/economics` | Top-down пороги, граница Platform P&L, source contract Google Sheets, sensitivity run-rate и интерактивные сегменты экономики |
| `/metric-tree` | React Flow-дерево метрик; поддерживает deep-link вида `?metric=fill-rate` |
| `/direct` | Воронка, отмены, Fill Rate, retention и direct-инициативы |
| `/agencies` | Agency Workspace, экономика и инициативы агентств |
| `/ugc-platform` | Пилотные ворота UGC и правило base P&L = 0 |
| `/supply` | Интерактивный портфель сетей, Supply, Data Coverage |
| `/data` | Data contracts и объяснимый интеллектуальный слой |
| `/commercial-models` | CPP / CPV / CPA / RevShare, Take Rate, reinvestment |
| `/roadmap` | Квартальные metric contracts Q1-Q4 и единый фильтр инициатив |
| `/governance` | Ритмы управления и решения фаундера |
| `/appendix` | Граница P&L, определения и evidence levels |
| `/present` | 12-экранный режим защиты; `←`/`→`, `M` маршрут, `N` заметки, `F`, `Esc`, `?slide=N` |

## Где менять контент

Не вносите финансовые числа и смысловые предпосылки прямо в JSX.

| Что изменяется | Источник истины |
|---|---|
| Финансовые пороги, contract Google Sheets, sensitivity, определения GMV/GP/Adjusted GP/CM/Take Rate, unit-экономика, сеть/GMV/GP | `src/content/finance.ts` |
| Метрики, формулы, связи дерева | `src/content/metrics.ts` |
| Инициативы, evidence, диапазоны сдвига драйвера, пересечения, квартальный путь и deep-link метрики | `src/content/initiatives.ts` |
| Диагнозы, roadmap, governance, модели оплаты, определения | `src/content/strategy-pages.ts` |
| Экраны `/present` | `src/content/presentation.ts` |
| Навигация, название, версия | `src/content/navigation.ts` |

После изменения данных выполните:

```bash
npm run verify
```

После изменения critical UI, адаптивных breakpoint-ов, `/present`, `/appendix` или print-стилей дополнительно выполните browser QA:

```bash
npx playwright install chromium # однократно после npm ci на новой машине
npm run test:qa
```

## Документация и handoff

- [`docs/01_PRD.md`](docs/01_PRD.md) - назначение и границы MVP;
- [`docs/02_INFORMATION_ARCHITECTURE.md`](docs/02_INFORMATION_ARCHITECTURE.md) - актуальная карта экранов и переходов;
- [`docs/03_STRATEGY_AND_METRICS.md`](docs/03_STRATEGY_AND_METRICS.md) - финансовая и продуктовая логика;
- [`docs/04_DATA_CONTRACTS.md`](docs/04_DATA_CONTRACTS.md) - определения показателей;
- [`docs/05_TECHNICAL_ARCHITECTURE.md`](docs/05_TECHNICAL_ARCHITECTURE.md) - фактическая архитектура;
- [`docs/06_UX_VISUAL_SPEC.md`](docs/06_UX_VISUAL_SPEC.md) - визуальная система;
- [`docs/07_ACCEPTANCE_CRITERIA.md`](docs/07_ACCEPTANCE_CRITERIA.md) - статус критериев MVP;
- [`docs/08_AGENT_HANDOFF.md`](docs/08_AGENT_HANDOFF.md) - инструкция для ИИ-агента;
- [`docs/09_LOCAL_RUNBOOK.md`](docs/09_LOCAL_RUNBOOK.md) - локальный запуск и диагностика;
- [`docs/10_BROWSER_PRINT_QA.md`](docs/10_BROWSER_PRINT_QA.md) - покрытие и результат browser/print QA;
- [`docs/11_PRESENTATION_SPEAKER_GUIDE.md`](docs/11_PRESENTATION_SPEAKER_GUIDE.md) - сценарий защиты: экран за экраном, вопросы фаундеру и ответы на сложные вопросы;
- [`docs/12_PRESENTATION_NARRATIVE_AUDIT.md`](docs/12_PRESENTATION_NARRATIVE_AUDIT.md) - аудит связности цели, обоснования, пути и белых пятен доверия; отражает применённые усиления.

Перед работой ИИ-агента откройте также [`AGENTS.md`](AGENTS.md). Он содержит обязательные стратегические ограничения и безопасный порядок внесения изменений.

## Критическая граница Platform P&L

В Platform входят direct self-service, агентская платформа и будущий UGC marketplace после прохождения пилотных ворот. Full Service и managed UGC **не входят** в GMV/GP/CM Platform. UGC-пилот имеет нулевой вклад в базовый P&L, пока не подтверждена unit-экономика.
