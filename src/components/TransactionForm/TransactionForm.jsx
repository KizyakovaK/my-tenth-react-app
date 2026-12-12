import { useState } from 'react';
import { categories } from '../../api/client.js';
import { validateTransaction } from '../../utils/validators.js';
import styles from './TransactionForm.module.css';
const today = new Date().toISOString().slice(0, 10);
export default function TransactionForm({ initial = {}, onSave, submitLabel = 'Сохранить операцию' }) {
  const [values, setValues] = useState({ title: '', type: 'expense', category: '', amount: '', date: today, status: 'completed', note: '', ...initial });
  const [touched, setTouched] = useState({}); const [submitted, setSubmitted] = useState(false);
  const errors = validateTransaction(values);
  const visibleErrors = Object.fromEntries(Object.entries(errors).filter(([key]) => touched[key] || submitted));
  const change = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  const field = (name, label, control) => <label className={styles.field} htmlFor={name}><span>{label}</span>{control}{visibleErrors[name] && <small className={styles.error} id={`${name}-error`} role="alert">{visibleErrors[name]}</small>}</label>;
  const input = (name, props = {}) => <input id={name} name={name} value={values[name]} onChange={change} onBlur={() => setTouched((current) => ({ ...current, [name]: true }))} aria-invalid={Boolean(visibleErrors[name])} aria-describedby={visibleErrors[name] ? `${name}-error` : undefined} {...props} />;
  const submit = (event) => { event.preventDefault(); setSubmitted(true); if (Object.keys(errors).length) return; onSave({ ...values, amount: Number(values.amount) }); };
  return <form className={styles.form} noValidate onSubmit={submit}>
    <div className={styles.typeSwitch} role="group" aria-label="Тип операции"><button type="button" className={values.type === 'expense' ? styles.selectedExpense : ''} onClick={() => setValues((current) => ({ ...current, type: 'expense' }))}>− Расход</button><button type="button" className={values.type === 'income' ? styles.selectedIncome : ''} onClick={() => setValues((current) => ({ ...current, type: 'income' }))}>＋ Доход</button></div>
    {field('title', 'Название операции', input('title', { placeholder: 'Например, продукты на неделю', maxLength: 70 }))}
    <div className={styles.two}>{field('amount', 'Сумма, ₽', input('amount', { type: 'number', min: '0.01', step: '0.01', placeholder: '0' }))}{field('date', 'Дата', input('date', { type: 'date' }))}</div>
    <div className={styles.two}>{field('category', 'Категория', <select id="category" name="category" value={values.category} onChange={change} onBlur={() => setTouched((current) => ({ ...current, category: true }))} aria-invalid={Boolean(visibleErrors.category)}><option value="">Выберите категорию</option>{categories.map((category) => <option key={category}>{category}</option>)}</select>)}{field('status', 'Статус', <select id="status" name="status" value={values.status} onChange={change}><option value="completed">Проведена</option><option value="planned">Запланирована</option></select>)}</div>
    {field('note', 'Заметка', <><textarea id="note" name="note" value={values.note} onChange={change} onBlur={() => setTouched((current) => ({ ...current, note: true }))} maxLength={180} rows={3} placeholder="Можно оставить небольшую заметку…" aria-invalid={Boolean(visibleErrors.note)} aria-describedby="note-count"/><small className={styles.counter} id="note-count">{values.note.length} / 180 символов</small></>)}
    <button className={styles.submit} type="submit">{submitLabel} <span>→</span></button>
  </form>;
}
