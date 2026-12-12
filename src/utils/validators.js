const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateTransaction(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Введите название операции.';
  if (!Number.isFinite(Number(values.amount)) || Number(values.amount) <= 0) errors.amount = 'Сумма должна быть больше нуля.';
  if (!values.date || Number.isNaN(Date.parse(`${values.date}T00:00:00`))) errors.date = 'Укажите корректную дату.';
  if (!values.category) errors.category = 'Выберите категорию.';
  if (!['income', 'expense'].includes(values.type)) errors.type = 'Выберите тип операции.';
  if (!['completed', 'planned'].includes(values.status)) errors.status = 'Выберите статус.';
  if ((values.note || '').length > 180) errors.note = 'Сократите заметку до 180 символов.';
  return errors;
}
export function validateEmail(value) { return emailPattern.test(value); }
