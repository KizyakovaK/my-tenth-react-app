import { Link, useNavigate } from 'react-router-dom';
import TransactionForm from '../components/TransactionForm/TransactionForm.jsx';
import { useFinance } from '../context/FinanceContext.jsx';
import styles from './FormPage.module.css';
export default function AddPage() {
  const { addTransaction } = useFinance(); const navigate = useNavigate();
  return <div className={styles.page}><Link className={styles.back} to="/">← На главную</Link><div className={styles.heading}><p>НОВАЯ ЗАПИСЬ</p><h1>Добавим в копилочку</h1><span>Каждая запись помогает лучше понимать свои финансы.</span></div><section className={styles.panel}><TransactionForm onSave={(values) => { addTransaction(values); navigate('/'); }} /></section></div>;
}
