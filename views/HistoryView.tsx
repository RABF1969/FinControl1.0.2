
import React, { useState, useMemo } from 'react';
import { Transaction } from '../types';
import { formatCurrency, formatDateDisplay } from '../utils';
import { TransactionItem } from '../components/TransactionItem';


interface HistoryViewProps {
  transactions: Transaction[];
  onBack: () => void;
  onSelectTransaction?: (transaction: Transaction) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ transactions, onBack, onSelectTransaction }) => {
  const [search, setSearch] = useState('');

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t =>
      t.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [transactions, search]);

  const groupedTransactions = useMemo(() => {
    const groups: { [key: string]: Transaction[] } = {};
    filteredTransactions.forEach(t => {
      const date = t.date;
      if (!groups[date]) groups[date] = [];
      groups[date].push(t);
    });
    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filteredTransactions]);

  const resultAmount = transactions.reduce((acc, t) => t.type === 'receita' ? acc + t.amount : acc - t.amount, 0);
  const totalIncome = transactions.filter(t => t.type === 'receita').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'despesa').reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="flex flex-col min-h-screen pb-24 max-w-md mx-auto">
      <header className="sticky top-0 z-30 bg-background-light dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between p-4 pb-2">
          <div className="flex items-center gap-3 flex-1">
            <button onClick={onBack} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">Histórico</h2>
          </div>
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-primary">
            <span className="material-symbols-outlined">ios_share</span>
          </button>
        </div>

        <div className="px-4 py-2">
          <div className="relative flex w-full items-center">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full p-3 pl-10 text-sm rounded-lg bg-card-light dark:bg-card-dark border-none focus:ring-2 focus:ring-primary placeholder:text-slate-400 shadow-sm transition-all"
              placeholder="Buscar transações, lojas..."
              type="text"
            />
          </div>
        </div>

        <div className="flex gap-2 p-4 pt-2 overflow-x-auto no-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white pl-4 pr-3 shadow-md">
            <span className="text-sm font-semibold">Este Mês</span>
            <span className="material-symbols-outlined text-[18px]">keyboard_arrow_down</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-card-light dark:bg-card-dark border border-slate-200 dark:border-slate-700 pl-4 pr-3">
            <span className="text-slate-700 dark:text-slate-200 text-sm font-medium">Categorias</span>
            <span className="material-symbols-outlined text-[18px] text-slate-400">keyboard_arrow_down</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-card-light dark:bg-card-dark border border-slate-200 dark:border-slate-700 pl-4 pr-3">
            <span className="text-slate-700 dark:text-slate-200 text-sm font-medium">Tipo</span>
            <span className="material-symbols-outlined text-[18px] text-slate-400">filter_list</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="mb-6">
          <div className="flex flex-col gap-1 rounded-2xl p-6 bg-gradient-to-br from-card-light to-slate-50 dark:from-card-dark dark:to-[#151e26] border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Resultado do período</p>
                <h3 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold">{formatCurrency(resultAmount)}</h3>
              </div>
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
            </div>
            <div className="relative z-10 mt-4 flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Entradas: {formatCurrency(totalIncome)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Saídas: {formatCurrency(totalExpense)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {groupedTransactions.map(([date, items]) => (
            <div key={date}>
              <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">
                {formatDateDisplay(date)}
              </h3>
              <div className="flex flex-col gap-2">
                {items.map(t => (
                  <TransactionItem
                    key={t.id}
                    transaction={t}
                    showDetails
                    onClick={() => onSelectTransaction?.(t)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

