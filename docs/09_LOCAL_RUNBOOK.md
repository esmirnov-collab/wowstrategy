# Local runbook: запуск, проверка и диагностика

## Обычный локальный запуск

```bash
cd wowblogger-platform-strategy
nvm use                    # опционально; проект использует Node 20
npm ci
npm run verify
npm run dev
```

Адрес: `http://localhost:3000`.

`npm run dev` использует Turbopack. Изменения в `src/content/*.ts`, компонентах и стилях обычно применяются автоматически.

## Запуск в локальной сети

```bash
npm run dev:lan
```

Сервер слушает `0.0.0.0:3000`. Откройте адрес компьютера в вашей сети, например `http://192.168.x.x:3000`.

## Локальная production-проверка

```bash
npm ci
npm run verify
npm run start
```

`npm run start` требует успешного `npm run build`. Для доступа из LAN:

```bash
npm run start:lan
```

## Browser / print QA

После первого `npm ci` на новой машине установите Chromium для Playwright:

```bash
npx playwright install chromium
# Linux: только если не хватает системных библиотек Chromium
npx playwright install-deps chromium
```

Запустите production-oriented browser QA:

```bash
npm run test:qa
```

Команда сама соберёт проект и поднимет isolated server на `127.0.0.1:3100`. Она проверяет desktop flow при 1440 px, mobile overflow с профилем iPhone 13 и A4 landscape PDF для `/appendix`. Артефакты последнего запуска: `test-results/` и `playwright-report/`.

Подробный coverage и последняя зафиксированная проверка — в [`10_BROWSER_PRINT_QA.md`](10_BROWSER_PRINT_QA.md).

## Быстрый smoke-test

После запуска откройте:

```text
/                               Главная
/economics                      Сегменты экономики
/metric-tree?metric=fill-rate   Дерево с выбранной метрикой
/direct                          Воронка и инициативы
/supply                          Переключатель сети
/present?slide=5                Режим защиты
```

Ожидаемое поведение:

- нет 404 и красного overlay Next.js;
- на `/metric-tree` масштабируется и панорамируется canvas; клик по узлу меняет panel справа и URL-параметр `metric`;
- на `/economics` переключаются Direct / Агентства / UGC;
- на `/supply` переключаются сети;
- на `/present` работают `←`, `→`, `F`, `Esc`; кнопки навигации отображают следующий экран.

## Частые проблемы

### `npm ci` сообщает о неподходящей версии Node

Проверьте:

```bash
node -v
npm -v
```

Нужен Node `20.20+` и npm `10+`. Если используете nvm:

```bash
nvm install 20
nvm use 20
```

### Порт 3000 занят

Запустите Next.js на другом порту:

```bash
npm run dev -- --port 3001
```

Или найдите и завершите процесс, использующий порт 3000.

### Сборка падает после изменения данных

1. Выполните `npm run lint` и исправьте первую ошибку.
2. Проверьте, что у инициативы `primaryMetricId` существует в `src/content/metrics.ts`.
3. Для нового узла дерева добавьте позицию в `metric-tree-canvas.tsx`.
4. Не передавайте DOM/React-компоненты в `src/content/*.ts`: эти файлы должны быть сериализуемым TypeScript-контентом.

### Live preview в Arena блокирует HMR

В `next.config.ts` есть `allowedDevOrigins` для текущего Arena preview host. Это не нужно для обычного `localhost`. Если AI-агент работает в новом sandbox и Next.js показывает точное предупреждение о новом host, заменить значение в `allowedDevOrigins` на host из сообщения и перезапустить dev-server.

### Страница выглядит без стилей

Не удаляйте импорты в `src/app/globals.css`: Tailwind 4, `tw-animate-css` и `shadcn/tailwind.css` нужны для существующих компонентов. Не подключайте CDN-стили: preview и изолированный viewer могут не иметь к ним доступа.

## Контроль перед commit или передачей другому агенту

```bash
npm run verify
```

Затем проверьте, что вместе с кодом закоммичены:

- `package.json` и `package-lock.json`, если менялись зависимости/скрипты;
- изменённые `src/content/*.ts`;
- изменённые docs и README;
- `.nvmrc`, `AGENTS.md` и `docs/08_AGENT_HANDOFF.md`, если менялось окружение или правила handoff.
