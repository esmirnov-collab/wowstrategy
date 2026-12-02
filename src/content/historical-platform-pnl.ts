export const historicalPlatformPnlSourceId = "direction-economics-2026-09";

/**
 * Read-only historical P&L imported from the September 2026 direction-economics export.
 * GMV is recognised at published status; acquiring is included in COGS. Services and UGC
 * are deliberately excluded. This is historical context, not the current rolling baseline.
 */
export const historicalPlatformPnl = [
  { month: "Июнь", gmv: "2,091 млн ₽", gp: "0,462 млн ₽", cm: "0,260 млн ₽", cmRate: "12,4%", directOpex: "−1,242 млн ₽", levelOne: "−0,982 млн ₽", segmentEbitda: "−5,267 млн ₽" },
  { month: "Июль", gmv: "2,049 млн ₽", gp: "0,429 млн ₽", cm: "0,267 млн ₽", cmRate: "13,0%", directOpex: "−0,834 млн ₽", levelOne: "−0,566 млн ₽", segmentEbitda: "−5,105 млн ₽" },
  { month: "Август", gmv: "1,426 млн ₽", gp: "0,336 млн ₽", cm: "0,215 млн ₽", cmRate: "15,1%", directOpex: "−1,191 млн ₽", levelOne: "−0,977 млн ₽", segmentEbitda: "−5,188 млн ₽" },
  { month: "Сентябрь", gmv: "1,829 млн ₽", gp: "0,404 млн ₽", cm: "0,250 млн ₽", cmRate: "13,7%", directOpex: "−0,996 млн ₽", levelOne: "−0,746 млн ₽", segmentEbitda: "−5,001 млн ₽" },
] as const;

export const historicalPlatformPnlJulSep = {
  period: "Июль–сентябрь 2026",
  gmv: "1,768 млн ₽ / мес.",
  cm: "0,244 млн ₽ / мес.",
  cmRate: "13,8%",
  levelOne: "−0,763 млн ₽ / мес.",
  segmentEbitda: "−5,098 млн ₽ / мес.",
};
