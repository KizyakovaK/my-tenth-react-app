import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext.jsx';
import { calculateSummary, summarizeCategories } from '../utils/calculations.js';
import { money } from '../utils/formatters.js';
import styles from './AnalyticsPage.module.css';
const palette = ['#6e8d70', '#e3a16b', '#8d9dba', '#c78379', '#b4a078', '#8f9b87', '#b49ab8', '#d2bd86'];
export default function AnalyticsPage() {
  const { transactions } = useFinance(); const summary = useMemo(() => calculateSummary(transactions), [transactions]); const categories = useMemo(() => summarizeCategories(transactions), [transactions]);
  const total = categories.reduce((sum, item) => sum + item.total, 0); let cursor = 0;
  const gradient = categories.length ? `conic-gradient(${categories.map((item, index) => { const start = cursor; cursor += item.percent; return `${palette[index % palette.length]} ${start}% ${cursor}%`; }).join(', ')})` : '#e9e8e0';
  return <div className={styles.page}><Link className={styles.back} to="/">← На главную</Link><div className={styles.heading}><p>ВАШИ ДЕНЬГИ В ЦИФРАХ</p><h1>Финансовая картина</h1><span>Посмотрите, на что уходят средства и откуда приходят.</span></div><section className={styles.summary}><article><span>Доходы</span><strong className={styles.income}>{money(summary.income)}</strong></article><article><span>Расходы</span><strong className={styles.expense}>{money(summary.expenses)}</strong></article><article><span>Баланс</span><strong>{money(summary.balance)}</strong></article></section><section className={styles.panel}><div><h2>Расходы по категориям</h2><p>Только проведённые операции</p></div>{categories.length ? <div className={styles.chartArea}><div className={styles.donut} style={{ background: gradient }}><div><strong>{money(total)}</strong><span>всего расходов</span></div></div><div className={styles.legend}>{categories.map((item, index) => <div className={styles.category} key={item.category}><i style={{ background: palette[index % palette.length] }}/><span>{item.category}<small>{item.count} {item.count === 1 ? 'операция' : 'операций'}</small></span><strong>{money(item.total)}</strong><em>{item.percent.toLocaleString('ru-RU', { maximumFractionDigits: 1 })}%</em></div>)}</div></div> : <p className={styles.empty}>Пока нет проведённых расходов. Добавьте операцию, чтобы увидеть аналитику.</p>}</section></div>;
}
