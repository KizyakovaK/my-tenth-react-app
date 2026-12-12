import { NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';
const links = [{ to: '/', label: 'Обзор', icon: '⌂' }, { to: '/analytics', label: 'Аналитика', icon: '◔' }, { to: '/add', label: 'Добавить', icon: '+' }];
export default function Layout() {
  return <div className={styles.shell}>
    <header className={styles.header}><NavLink to="/" className={styles.brand}><span className={styles.logo}>к</span><span>копилочка<small>финансы с заботой</small></span></NavLink><nav className={styles.nav} aria-label="Главная навигация">{links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}><span>{link.icon}</span>{link.label}</NavLink>)}</nav><div className={styles.avatar} aria-label="Профиль">К</div></header>
    <main className={styles.main}><Outlet /></main>
    <footer className={styles.footer}>Копилочка · маленькие шаги складываются в большие цели <span>Ваши данные хранятся только в этом браузере</span></footer>
  </div>;
}
