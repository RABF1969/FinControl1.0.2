
import React from 'react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils';
import { TransactionItem } from '../components/TransactionItem';


interface DashboardViewProps {
  transactions: Transaction[];
  onAddTransaction: (type: 'receita' | 'despesa') => void;
  onViewAll: () => void;
  isValuesVisible: boolean;
  onTogglePrivacy: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  transactions,
  onAddTransaction,
  onViewAll,
  isValuesVisible,
  onTogglePrivacy
}) => {
  const balance = transactions.reduce((acc, t) => t.type === 'receita' ? acc + t.amount : acc - t.amount, 0);
  const monthlyIncome = transactions.filter(t => t.type === 'receita').reduce((acc, t) => acc + t.amount, 0);
  const monthlyExpense = transactions.filter(t => t.type === 'despesa').reduce((acc, t) => acc + t.amount, 0);

  const formatValue = (value: number) => {
    return isValuesVisible ? formatCurrency(value) : 'R$ •••••';
  };

  return (
    <main className="w-full max-w-md mx-auto flex flex-col gap-6 p-4 pb-24">
      {/* Balance Card */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-[#0f65c0] text-white p-6 shadow-lg shadow-primary/20">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/10 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-black/10 blur-xl"></div>
        <div className="relative z-10 flex flex-col gap-1">
          <div className="flex items-center gap-2 text-primary-100 mb-1">
            <span className="text-sm font-medium opacity-90">Saldo Atual</span>
            <button
              onClick={onTogglePrivacy}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]">
                {isValuesVisible ? 'visibility' : 'visibility_off'}
              </span>
            </button>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight">{formatValue(balance)}</h2>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center justify-center w-5 h-5 rounded-full bg-white/20">
              <span className="material-symbols-outlined text-xs">trending_up</span>
            </div>
            <span className="text-sm font-medium">+5% este mês</span>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onAddTransaction('receita')}
          className="flex items-center justify-center gap-2 h-12 rounded-xl bg-success/10 hover:bg-success/20 text-success font-bold transition-colors"
        >
          <span className="material-symbols-outlined text-xl">add_circle</span>
          <span className="text-sm">Nova Receita</span>
        </button>
        <button
          onClick={() => onAddTransaction('despesa')}
          className="flex items-center justify-center gap-2 h-12 rounded-xl bg-danger/10 hover:bg-danger/20 text-danger font-bold transition-colors"
        >
          <span className="material-symbols-outlined text-xl">remove_circle</span>
          <span className="text-sm">Nova Despesa</span>
        </button>
      </section>

      {/* Monthly Summary Chart */}
      <section className="flex flex-col gap-4 rounded-2xl bg-card-light dark:bg-card-dark p-5 shadow-sm border border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Resumo Mensal</h3>
            <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              {formatValue(monthlyIncome - monthlyExpense)}
            </p>
            <span className="text-xs text-success font-medium">Economia positiva</span>
          </div>
          <button className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-xl">bar_chart</span>
          </button>
        </div>

        <div className="mt-2">
          <div className="flex items-end justify-between gap-4 h-32 px-2 relative">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
              <div className="w-full h-px bg-slate-500"></div>
              <div className="w-full h-px bg-slate-500"></div>
              <div className="w-full h-px bg-slate-500"></div>
            </div>
            <div className="w-full flex gap-6 items-end justify-center z-10">
              <div className="flex flex-col items-center gap-2 flex-1 group">
                <div className="w-full max-w-[60px] bg-success/20 dark:bg-success/10 rounded-t-lg relative group-hover:bg-success/30 transition-all h-[80%] flex items-end justify-center overflow-hidden">
                  <div className="w-full bg-success absolute bottom-0 h-[70%] rounded-t-sm"></div>
                </div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-success transition-colors">Entradas</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1 group">
                <div className="w-full max-w-[60px] bg-danger/20 dark:bg-danger/10 rounded-t-lg relative group-hover:bg-danger/30 transition-all h-[60%] flex items-end justify-center overflow-hidden">
                  <div className="w-full bg-danger absolute bottom-0 h-[85%] rounded-t-sm"></div>
                </div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-danger transition-colors">Saídas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="flex flex-col mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Transações Recentes</h3>
          <button
            onClick={onViewAll}
            className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Ver todas
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {transactions.slice(0, 4).map(transaction => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      </section>
    </main>
  );
};
