const wait = (signal) => new Promise((resolve, reject) => {
  const timer = setTimeout(resolve, 220);
  signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('Запрос отменён', 'AbortError')); }, { once: true });
});
const seed = [
  { id: 't-101', title: 'Зарплата', type: 'income', category: 'Работа', amount: 58000, date: '2026-12-01', status: 'completed', note: 'Основная зарплата за месяц.' },
  { id: 't-102', title: 'Продукты на неделю', type: 'expense', category: 'Продукты', amount: 2450, date: '2026-12-03', status: 'completed', note: 'Покупки в супермаркете.' },
  { id: 't-103', title: 'Кофе с собой', type: 'expense', category: 'Кафе', amount: 280, date: '2026-12-04', status: 'completed', note: '' },
  { id: 't-104', title: 'Подработка', type: 'income', category: 'Подработка', amount: 7500, date: '2026-12-05', status: 'completed', note: 'Небольшой проект.' },
  { id: 't-105', title: 'Абонемент', type: 'expense', category: 'Здоровье', amount: 1900, date: '2026-12-07', status: 'planned', note: 'Оплатить до конца недели.' },
  { id: 't-106', title: 'Подарок маме', type: 'expense', category: 'Покупки', amount: 3200, date: '2026-12-08', status: 'completed', note: 'Подарок к празднику.' },
  { id: 't-107', title: 'Проезд', type: 'expense', category: 'Транспорт', amount: 760, date: '2026-12-09', status: 'completed', note: '' },
  { id: 't-108', title: 'Возврат за заказ', type: 'income', category: 'Другое', amount: 890, date: '2026-12-10', status: 'completed', note: '' },
];
export const categories = ['Работа', 'Подработка', 'Продукты', 'Кафе', 'Транспорт', 'Покупки', 'Здоровье', 'Жильё', 'Развлечения', 'Другое'];
export async function fetchTransactions({ signal } = {}) { await wait(signal); return seed; }
export async function fetchTransactionById(id, { signal } = {}) { await wait(signal); const item = seed.find((entry) => entry.id === id); if (!item) throw new Error('Операция не найдена'); return item; }
export async function searchTransactions(items, query, { signal } = {}) {
  await wait(signal);
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => `${item.title} ${item.note} ${item.category}`.toLowerCase().includes(normalized));
}
