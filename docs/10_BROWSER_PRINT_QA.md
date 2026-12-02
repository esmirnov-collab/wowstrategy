# Browser / print QA - 19 ноября 2026

## Цель и границы

Проверен текущий MVP в production-режиме Next.js. Проверка покрывает критический пользовательский путь, responsive-поведение на mobile и печать самой насыщенной табличной страницы. Это не проверка live-DWH, авторизации, editor-режима или отдельного продуктового PDF/PPTX export: они остаются вне scope MVP.

## Среда и запуск

- Playwright `@playwright/test` (Chromium);
- production server: `npm run build && npm run start -- --hostname 127.0.0.1 --port 3100`;
- desktop: Chromium, viewport `1440 × 1000`;
- mobile: Chromium с профилем iPhone 13 (`390 × 844`);
- print: Chromium `print` media, A4 landscape, с фоном.

Первичная подготовка браузера на новой Linux-машине:

```bash
npm ci
npx playwright install chromium
# если в системе отсутствуют библиотеки Chromium:
npx playwright install-deps chromium
```

Запуск набора:

```bash
npm run test:qa
```

Playwright сам создаёт свежую production-сборку и сервер на порту `3100`. Артефакты последнего прогона находятся в `test-results/`, HTML-отчёт - в `playwright-report/`.

## Что автоматизировано

### Desktop - critical flows

`tests/e2e/portal.desktop.spec.ts` проверяет:

1. главную страницу и базовый визуальный токен фона;
2. `/economics`: раздельные финансовые определения, наличие Adjusted GP и явный статус согласования с финансовой функцией;
3. единый портфель `/roadmap`: фильтр Q3, направление «UGC на платформе» и переход к Q4;
4. deep-link `/metric-tree?metric=fill-rate-items`, выбор узла Retention, отдельный узел GP и обновление URL;
5. `/present?slide=5`: открытие заметок, вопроса фаундеру и evidence cards; маршрут и переход на экран UGC;
6. отсутствие document-level горизонтального overflow на `/`, `/economics`, `/roadmap`, `/metric-tree` и `/present` при 1440 px;
7. отсутствие `console.error` и `pageerror` по указанному критическому пути.

### Mobile - critical layout

`tests/e2e/portal.mobile.spec.ts` проверяет `/`, `/economics`, `/roadmap` и `/present?slide=5` на отсутствие горизонтального overflow при ширине iPhone 13. На экране защиты отдельно проверяется доступность notes через touch-friendly кнопку «Заметки».

### Print

`tests/e2e/portal.desktop.spec.ts` открывает `/appendix`, включает `print` media, сохраняет screenshot и генерирует A4 landscape PDF. Тест требует непустой PDF размером более 10 КБ.

## Результат последнего прогона

```text
npm run test:qa
3 passed (22.9s)
```

| Область | Статус | Наблюдение |
|---|---|---|
| Desktop critical path | Пройдено | Financial contract, фильтры инициатив, deep-link дерева, заметки/маршрут защиты и переход между экранами работают |
| Console/runtime errors | Пройдено | В проверенном desktop-пути `console.error` и page errors не зафиксированы |
| Desktop width | Пройдено | На пяти критических страницах нет горизонтального overflow при 1440 px |
| Mobile width | Пройдено | На четырёх критических страницах нет горизонтального overflow при 390 px |
| Mobile presentation controls | Пройдено | Добавлены и проверены компактные кнопки маршрута и заметок; notes открываются без клавиатуры |
| Print/PDF | Пройдено | `/appendix`: PDF `appendix-landscape.pdf`, 136 465 Б, 5 страниц; screenshot print-layout визуально подтверждает читаемую таблицу и повтор заголовка на продолжении |

## Исправление по итогам QA

В шапку `/present` добавлены mobile-версии кнопок «Маршрут» и «Заметки». До этого notes можно было открыть клавишей `N`, но на touch-экране не было отдельного явного элемента управления. Новые кнопки используют те же panel state и закрываются стандартным `Esc`/переключением другой панели.

## Ограничения и следующий ручной уровень

- Набор тестирует Chromium. При подготовке внешнего релиза отдельно проверить Safari и Firefox, а также реальные устройства.
- PDF сейчас - QA-артефакт браузерной печати, а не поддерживаемый отдельный export route.
- При существенном изменении таблиц `/appendix`, компонентов `/present`, breakpoint-ов или React Flow нужно снова выполнить `npm run test:qa` и визуально посмотреть обновлённые screenshots/PDF.
