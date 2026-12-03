# Retention cohort contract for the level-1 model

## Status

Approved event: `published`.

No values from this contract are to be entered in Google Sheets until the model and scenario calibration are agreed.

## Cohort definition

- M1 is the calendar month of a customer's first `published` campaign.
- RR2 means that an M1 customer has at least one `published` campaign in the second calendar month.
- RR3 means that the same customer has at least one `published` campaign in the third month, with no monthly gap since M1.
- RR4 uses the same consecutive activity rule in the fourth month.
- A month with no `published` campaign ends the original retention chain.
- A customer returning after a gap enters a separate reactivation funnel. It does not extend the original cohort's retention chain.

## Link from acquisition to the cohort

CR новых в первый депозит is not equal to the M1 cohort count. The model uses:

```text
New published cohort M1
= registrations × CR first deposit × CR(first deposit -> first published within 30 days)
```

The deposit-to-first-published conversion remains fixed in the first iteration and must come from the baseline extract.

## Cohort-stock model

```text
Active cohort stock in month t
= new M1 in t
+ M1 cohort in t-1 × RR2
+ M1 cohort in t-2 × RR3
+ M1 cohort in t-3 × RR4
+ qualified long-tail cohorts
+ fixed reactivation base

GMV = active cohort stock × frequency × basket × Fill Rate × post check
CM = GMV × fixed CM margin
```

Only Fill Rate, retention profile and CR first deposit are scenario drivers. Registrations, campaign frequency, basket, post check, deposit-to-first-published conversion, reactivation base and CM margin are constants in the first iteration.

## Scenario status

Retention profile `RR2 70-80%, RR3 50-60%, RR4 20%, long tail to M12` is recorded as a **structural upside**. It is not a Q1 base-case forecast and not a normal continuation of the historical cohort curve.

The current cohort table measures non-consecutive monthly activity. For mature 2026 cohorts its weighted values are M2 16,6%, M3 10,3% and M4 7,5%. Strict consecutive RR3/RR4 will be lower until Analytics supplies client-level intersections without monthly gaps.

Therefore:

- pessimistic and realistic retention profiles are calibrated only after the strict baseline is available;
- the structural upside profile is retained as the upper scenario for the future dashboard;
- Fill Rate 70% / 80% / 85% remains a working scenario ladder, with 90% as the ceiling without structural change;
- CR first deposit is reverse-calculated in every scenario and capped at 50%.

## Long-tail rule

- RR4 = 20% is the entry rate into the long-tail proxy.
- Customers active without a gap through M4 are modelled as retained through M5-M12.
- For an individual who enters this tail, planning LT is 12 calendar months in total.
- The cohort-level expected active lifetime is therefore: `1 + RR2 + RR3 + 9 × RR4` months.

This is a planning proxy to validate against actual cohorts, not an assertion that every tail customer will publish in every future month.

## Required baseline inputs before calibration

1. Monthly count of new M1 `published` customers.
2. Cohort survival by month RR2-RR5 under the `published` event definition.
3. Current cohort stock by tenure M1-M12.
4. Conversion from first deposit to first `published` within 30 days.
5. Monthly reactivation base and its GMV, held fixed in the first iteration.
6. Confirmation of the historical constants: registrations, frequency, basket, post check and CM margin.
