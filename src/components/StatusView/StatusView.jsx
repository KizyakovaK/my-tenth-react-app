import styles from './StatusView.module.css';
export default function StatusView({ loading, error, onRetry }) {
  if (loading) return <div className={styles.state} role="status">Загружаем ваши операции…</div>;
  if (error) return <div className={styles.state} role="alert"><p>{error}</p><button onClick={onRetry}>Попробовать снова</button></div>;
  return null;
}
