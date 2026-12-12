export function calculateSummary(items) {
  const completed = items.filter((item) => item.status === 'completed');
  const income = completed.filter((item) => item.type === 'income').reduce((sum, item) => sum + Number(item.amount), 0);
  const expenses = completed.filter((item) => item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0);
  const planned = items.filter((item) => item.status === 'planned' && item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0);
  return { income, expenses, balance: income - expenses, planned };
}
export function summarizeCategories(items) {
  const expenses = items.filter((item) => item.type === 'expense' && item.status === 'completed');
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const groups = expenses.reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + Number(item.amount);
    return result;
  }, {});
  return Object.entries(groups).map(([category, amount]) => ({ category, total: amount, percent: total ? amount / total * 100 : 0, count: expenses.filter((item) => item.category === category).length })).sort((a, b) => b.total - a.total);
}
