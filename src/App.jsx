import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import TransactionPage from './pages/TransactionPage.jsx';
import AddPage from './pages/AddPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return <Routes><Route element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="transaction/:id" element={<TransactionPage />} />
    <Route path="add" element={<AddPage />} />
    <Route path="analytics" element={<AnalyticsPage />} />
    <Route path="404" element={<NotFoundPage />} />
    <Route path="*" element={<Navigate to="/404" replace />} />
  </Route></Routes>;
}
