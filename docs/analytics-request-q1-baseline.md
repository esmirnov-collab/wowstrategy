# Запрос в Аналитику: baseline для модели Platform Q1 2027

Нужна короткая выгрузка для согласования GMV-модели Q1. Не нужны карточки блогеров, рейтинги, NPS, CPA, прогнозы и маркетинговые отчёты.

## Scope

- Период: 3 последних полностью закрытых календарных месяца. Если выгрузка собирается в ноябре 2026: август - октябрь 2026. Неполный месяц не включать.
- Только Platform: direct self-service и agency.
- Исключить Full Service, managed UGC, тестовые и внутренние аккаунты.
- Деньги в рублях.
- Gross Bookings: только успешные top-ups. Refund и chargeback дать отдельной строкой, не вычитать молча.
- GMV: только размещения в статусе `published`.
- PII не нужна: идентификаторы можно захешировать.

## Отдать 4 таблицы

### 1. Трафик и регистрации

Гранулярность: `месяц × initial_channel_model × source_group`.

Поля:

- `month`;
- `initial_channel_model`: direct / agency / unknown;
- `source_group`, если атрибуция надёжна; иначе `all`;
- `qualified_sessions` или `unique_visitors` по одному согласованному определению;
- `registrations`;
- `registrations_with_first_topup_30d`;
- `first_topup_amount_30d_rub` для этих регистраций.

Если данные по sessions/visitors ненадёжны, поле не подменять pageviews: вернуть `unknown`. Тогда conversion visit -> registration не используем в модели этого цикла.

### 2. Клиент-месяц: первые и повторные пополнения

Гранулярность: `месяц × billing_account_id × channel_model`.

Поля:

- `month`;
- `billing_account_id` - стабильный hash ID;
- `channel_model`: direct / agency / unknown;
- `first_successful_topup_at` - дата первого успешного top-up за всю историю аккаунта;
- `first_topup_count`, `first_topup_amount_rub` - только первый в жизни top-up;
- `repeat_topup_count`, `repeat_topup_amount_rub` - все top-ups после первого;
- `refund_amount_rub`, `chargeback_amount_rub`;
- `first_published_at` - дата первого `published` за всю историю аккаунта;
- `published_gmv_rub`, `published_placements_count` за месяц.

Из этой таблицы должны считаться: Gross Bookings, новые и повторные плательщики, новые и повторные суммы top-ups, 30-day first published GMV success, published GMV по direct и agency.

### 3. Исполнение заявок

Гранулярность: `месяц создания заявки × channel_model × сеть`.

Поля:

- `request_created_month`;
- `channel_model`;
- `network`;
- `requests_created_count`;
- `requests_published_30d_count`;
- `requests_cancelled_30d_count`;
- `requests_open_after_30d_count`;
- `published_gmv_30d_rub`.

Из этой таблицы считаются Fill Rate по размещениям, отмены и зависшие заявки. Причины отмен пока не нужны.

### 4. Месячная unit economics

Гранулярность: `месяц × channel_model`.

Поля:

- `published_gmv_rub`;
- `platform_revenue_or_commission_rub`;
- `supply_payout_rub`;
- `acquiring_rub`;
- `variable_operating_costs_rub`;
- `contribution_margin_rub`.

Если точного разреза direct/agency нет, отдать общую строку Platform и отметить это.

## Правила качества

1. Для 30-day метрик использовать только зрелые когорты, у которых закончились 30 календарных дней наблюдения. Незрелые строки отдать отдельно, но не включать в итог.
2. Передать короткий data dictionary: источники, дата среза, часовой пояс, статусы успешного top-up и `published`.
3. Сверить месячные суммы top-ups с платёжным источником, а published GMV с финансовым отчётом в том же scope. Расхождения показать отдельной строкой.
4. Не склеивать платежи и заявки на уровне сырых строк: это может умножить суммы из-за one-to-many связи.
5. Если поля нет, указать `unknown`; не подставлять оценку.
