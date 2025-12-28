

import React, { useMemo, useState } from 'react';
import { Transaction, Category } from '../types';
import { formatCurrency } from '../utils';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface ReportsViewProps {
  transactions: Transaction[];
  categories: Category[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({ transactions, categories }) => {
  const [period, setPeriod] = useState<'30d' | '90d' | 'year'>('30d');

  const { totalReceived, totalSpent, balanceResult, balancePercentage } = useMemo(() => {
    // Filter by period (mock implementation for period, currently using all)
    // In a real app, you'd filter `transactions` based on `period` state here.

    const received = transactions
      .filter(t => t.type === 'receita')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const spent = transactions
      .filter(t => t.type === 'despesa')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const balance = received - spent;

    // Quick percentage calc (vs mock previous month of 0 for now to avoid divide by zero)
    const percentage = 100;

    return {
      totalReceived: received,
      totalSpent: spent,
      balanceResult: balance,
      balancePercentage: percentage
    };
  }, [transactions, period]);

  const chartData = useMemo(() => {
    // Group transactions by date and calculate cumulative balance
    // Sort transactions by date ascending first
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const data: { name: string; saldo: number }[] = [];
    let currentBalance = 0;

    // Aggregate by day
    const dailyMap = new Map<string, number>();

    sorted.forEach(t => {
      const amount = t.type === 'receita' ? t.amount : -t.amount;
      const dateKey = new Date(t.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

      const prevVal = dailyMap.get(dateKey) || 0;
      dailyMap.set(dateKey, prevVal + amount);
    });

    // Create cumulative chart data
    // Ideally we iterate through all days in range, but for now just transaction days
    Array.from(dailyMap.keys()).forEach(dateKey => {
      const dailyChange = dailyMap.get(dateKey) || 0;
      currentBalance += dailyChange;
      data.push({ name: dateKey, saldo: currentBalance });
    });

    // If no data, show at least one point
    if (data.length === 0) return [{ name: 'Hoje', saldo: 0 }];

    return data;
  }, [transactions]);

  const categorySpending = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'despesa');
    const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

    const spendingMap = new Map<string, number>();

    expenses.forEach(t => {
      const current = spendingMap.get(t.category) || 0;
      spendingMap.set(t.category, current + t.amount);
    });

    const result = Array.from(spendingMap.entries()).map(([catId, amount]) => {
      // Find category info
      const catInfo = categories.find(c => c.id === catId);
      const name = catInfo ? catInfo.name : catId; // Fallback to ID if not found
      const color = catInfo ? catInfo.color : 'bg-gray-500';
      const icon = catInfo ? catInfo.icon : 'category';

      return {
        name,
        amount,
        color,
        icon,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
      };
    });

    return result.sort((a, b) => b.amount - a.amount);
  }, [transactions, categories]);

  return (
    <div className="flex flex-col min-h-screen pb-24 max-w-md mx-auto w-full">
      <header className="sticky top-0 z-20 flex items-center justify-between bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md p-4 pb-2 border-b border-gray-200 dark:border-gray-800/50">
        <h2 className="text-xl font-extrabold leading-tight tracking-tight flex-1">Relatórios</h2>
        <button className="flex items-center justify-center rounded-full h-10 w-10 text-primary">
          <span className="material-symbols-outlined">filter_list</span>
        </button>
      </header>

      <div className="flex gap-3 px-4 py-4 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setPeriod('30d')}
          className={`flex h-9 shrink-0 items-center justify-center rounded-full px-5 shadow-lg transition-all ${period === '30d' ? 'bg-primary text-white shadow-primary/20' : 'bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 text-slate-500'}`}
        >
          <p className="text-sm font-bold">30 Dias</p>
        </button>
        {['90d', 'year'].map(p => (
          <button
            key={p}
            onClick={() => setPeriod(p as any)}
            className={`flex h-9 shrink-0 items-center justify-center rounded-full px-5 border text-sm font-medium transition-all ${period === p ? 'bg-primary text-white border-primary' : 'bg-white dark:bg-card-dark border-gray-200 dark:border-gray-700 text-slate-500 dark:text-slate-400'}`}
          >
            {p === '90d' ? '90 Dias' : 'Ano'}
          </button>
        ))}
      </div>

      <main className="flex-1 px-4 space-y-6">
        <div className="flex flex-col gap-1 rounded-2xl p-6 bg-gradient-to-br from-card-light to-gray-50 dark:from-card-dark dark:to-[#151c24] shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex justify-between items-start">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider">Resultado (Período)</p>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${balanceResult >= 0 ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
              <span className={`material-symbols-outlined text-[16px] ${balanceResult >= 0 ? 'text-[#0bda5b]' : 'text-red-500'}`}>
                {balanceResult >= 0 ? 'trending_up' : 'trending_down'}
              </span>
            </div>
          </div>
          <p className={`text-3xl font-extrabold leading-tight mt-2 ${balanceResult >= 0 ? 'text-slate-900 dark:text-white' : 'text-red-500'}`}>
            {formatCurrency(balanceResult)}
          </p>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mt-1">Saldo acumulado no período</p>
        </div>

        <section>
          <h2 className="text-lg font-bold leading-tight mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">show_chart</span>
            Evolução do Saldo
          </h2>
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-card-light dark:bg-card-dark p-4 shadow-sm h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSaldo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#137fec" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#137fec" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#637588" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  formatter={(value: number) => [formatCurrency(value), 'Saldo']}
                />
                <Area type="monotone" dataKey="saldo" stroke="#137fec" strokeWidth={3} fillOpacity={1} fill="url(#colorSaldo)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold leading-tight mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-red-500">pie_chart</span>
            Despesas por Categoria
          </h2>
          <div className="flex flex-col gap-5">
            {categorySpending.length > 0 ? categorySpending.map(cat => (
              <div key={cat.name} className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full ${cat.color} bg-opacity-10 dark:bg-opacity-20 flex items-center justify-center text-white`}>
                      <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
                    </div>
                    <span className="text-sm font-semibold">{cat.name}</span>
                  </div>
                  <span className="text-sm font-bold">{formatCurrency(cat.amount)}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div className={`${cat.color} h-2 rounded-full`} style={{ width: `${cat.percentage}%` }}></div>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-slate-500">
                <span className="material-symbols-outlined text-4xl mb-2">savings</span>
                <p>Sem despesas registradas</p>
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold leading-tight mb-4">Resumo do Período</h2>
          <div className="flex flex-col rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-card-light dark:bg-card-dark">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400">
                  <span className="material-symbols-outlined">arrow_downward</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-sm font-bold">Entradas</p>
                  <p className="text-xs text-slate-500">Total recebido</p>
                </div>
              </div>
              <p className="text-base font-bold text-green-600 dark:text-green-400">{formatCurrency(totalReceived)}</p>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400">
                  <span className="material-symbols-outlined">arrow_upward</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-sm font-bold">Saídas</p>
                  <p className="text-xs text-slate-500">Total gasto</p>
                </div>
              </div>
              <p className="text-base font-bold text-red-600 dark:text-red-400">{formatCurrency(totalSpent)}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
