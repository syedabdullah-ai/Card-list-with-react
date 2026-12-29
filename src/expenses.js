const KEY = 'expense-cards-v1';
export const formatMoney = cents => new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(cents / 100);

export function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}
export function validateExpense(data) {
  const title = String(data?.title ?? '').trim();
  const price = String(data?.price ?? '').trim();
  const date = String(data?.date ?? '');
  const cents = Math.round(Number(price) * 100);
  if (title.length < 2 || title.length > 50) return 'Enter a title between 2 and 50 characters.';
  if (!/^\d+(\.\d{1,2})?$/.test(price) || !Number.isSafeInteger(cents) || cents < 1 || cents > 500000) return 'Enter a price between $0.01 and $5,000.00 (up to two decimal places).';
  if (!validDate(date)) return 'Choose a valid expense date.';
  return '';
}
export const normalize = data => ({title: data.title.trim(), price: Number(data.price).toFixed(2), date: data.date});
export const toCents = data => Math.round(Number(data.price) * 100);

export function readExpenses() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(value)) return [];
    const ids = new Set();
    return value.filter(item => {
      if (typeof item?.id !== 'string' || ids.has(item.id) || validateExpense(item.data)) return false;
      ids.add(item.id);return true;
    }).map(item => ({id: item.id, data: normalize(item.data)}));
  } catch { return []; }
}
export function writeExpenses(expenses) {
  try { localStorage.setItem(KEY, JSON.stringify(expenses)); return true; }
  catch { return false; }
}
export function newIdFor(list) {
  let suffix = 0;
  const base = typeof window.crypto?.randomUUID === 'function' ? window.crypto.randomUUID() : Date.now().toString(36);
  let id = base;
  const ids = new Set(list.map(item => item.id));
  while (ids.has(id)) id = base + '-' + (++suffix);
  return id;
}
