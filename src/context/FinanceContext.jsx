import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchTransactions } from '../api/client.js';
const FinanceContext = createContext(null);
const STORAGE_KEY = 'kopilochka-transactions-v1';
function loadTransactions() {
  try { const raw = localStorage.getItem(STORAGE_KEY); if (!raw) return []; const parsed = JSON.parse(raw); return Array.isArray(parsed) ? parsed : []; }
  catch { return []; }
}
export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [ready, setReady] = useState(() => localStorage.getItem(STORAGE_KEY) !== null);
  useEffect(() => {
    if (ready) return undefined;
    const controller = new AbortController();
    fetchTransactions({ signal: controller.signal }).then((data) => { setTransactions((current) => current.length ? current : data); setReady(true); }).catch((error) => { if (error.name !== 'AbortError') setReady(true); });
    return () => controller.abort();
  }, [ready]);
  useEffect(() => { if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions)); }, [transactions, ready]);
  const value = useMemo(() => ({ transactions, ready,
    addTransaction: (item) => setTransactions((current) => [{ ...item, id: `t-${Date.now()}-${Math.random().toString(16).slice(2, 6)}` }, ...current]),
    updateTransaction: (id, changes) => setTransactions((current) => current.map((item) => item.id === id ? { ...item, ...changes } : item)),
    deleteTransaction: (id) => setTransactions((current) => current.filter((item) => item.id !== id)),
  }), [transactions, ready]);
  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}
export function useFinance() { const context = useContext(FinanceContext); if (!context) throw new Error('useFinance должен использоваться внутри FinanceProvider'); return context; }
