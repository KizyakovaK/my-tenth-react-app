import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';
export default function NotFoundPage() { return <section className={styles.page}><span>404</span><h1>Кажется, эта страница потерялась</h1><p>Но ваши финансы на месте. Вернёмся на главную?</p><Link to="/">На главную страницу →</Link></section>; }
