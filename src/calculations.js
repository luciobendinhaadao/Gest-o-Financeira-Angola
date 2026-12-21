export function calculateMetrics(rows = [], fixedExpenses = 0, hours = 0) {
  const sum = (key) => rows.reduce((total, row) => total + Math.max(0, Number(row?.[key]) || 0), 0);
  const cost = sum("cost");
  const sales = sum("sales");
  const loss = sum("losses");
  const stock = sum("stock");
  const fixed = Math.max(0, Number(fixedExpenses) || 0);
  const contributionProfit = sales - cost - loss;
  const contributionMargin = sales > 0 ? contributionProfit / sales : 0;
  const profit = contributionProfit - fixed;
  return { cost, sales, loss, stock, fixedExpenses: fixed, contributionProfit,
    contributionMargin, profit, margin: sales > 0 ? profit / sales : 0,
    breakEven: contributionMargin > 0 ? fixed / contributionMargin : null,
    hourlyGain: Number(hours) > 0 ? profit / Number(hours) : null };
}
export function dailySalesNeeded(goal, profit, days, contributionMargin) {
  const remaining = Math.max(0, (Number(goal) || 0) - (Number(profit) || 0));
  const margin = Number(contributionMargin) || 0;
  const duration = Number(days) || 0;
  if (remaining === 0) return 0;
  if (duration <= 0 || margin <= 0) return null;
  return remaining / (duration * margin);
}