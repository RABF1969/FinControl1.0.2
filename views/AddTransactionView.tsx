

import React, { useState, useEffect } from 'react';
import { Transaction, TransactionType, Category } from '../types';

interface AddTransactionViewProps {
  onSave: (transaction: Omit<Transaction, 'id'>) => void;
  onDelete?: () => void;
  onCancel: () => void;
  onAddCategory: () => void;
  initialType?: TransactionType;
  initialData?: Transaction | null;
  categories: Category[];
}

export const AddTransactionView: React.FC<AddTransactionViewProps> = ({
  initialType = 'despesa',
  initialData,
  categories,
  accounts,
  onSave,
  onDelete,
  onAddCategory,
  onCancel,
}) => {
  const [type, setType] = useState<TransactionType>(initialData?.type || initialType);
  const [amount, setAmount] = useState(initialData?.amount?.toString() || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [categoryId, setCategoryId] = useState(initialData?.category || '');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(initialData?.time || new Date().toTimeString().slice(0, 5));
  const [accountId, setAccountId] = useState(initialData?.accountId || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      type,
      amount: Number(amount),
      description,
      category: categoryId,
      date,
      time,
      accountId: accountId || undefined, // Pass accountId
    });
  };

  const selectedCategory = categories.find(c => c.id === categoryId);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md sticky top-0 z-10">
        <button onClick={onCancel} className="p-2 -ml-2 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setType('despesa')}
            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${type === 'despesa'
              ? 'bg-white dark:bg-card-dark text-danger shadow-sm'
              : 'text-slate-500 dark:text-slate-400'
              }`}
          >
            Despesa
          </button>
          <button
            onClick={() => setType('receita')}
            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${type === 'receita'
              ? 'bg-white dark:bg-card-dark text-success shadow-sm'
              : 'text-slate-500 dark:text-slate-400'
              }`}
          >
            Receita
          </button>
        </div>
        {initialData && onDelete ? (
          <button onClick={onDelete} className="p-2 -mr-2 text-danger hover:text-red-700 transition-colors">
            <span className="material-symbols-outlined">delete</span>
          </button>
        ) : (
          <div className="w-10"></div>
        )}
      </header>

      <main className="flex-1 p-4 pb-32">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-md mx-auto">

          {/* Amount Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Valor</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">R$</span>
              <input
                type="number"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0,00"
                className={`w-full pl-12 pr-4 py-4 rounded-xl text-4xl font-bold bg-white dark:bg-card-dark border-2 focus:border-opacity-100 outline-none transition-all shadow-sm placeholder:text-slate-300 ${type === 'despesa'
                  ? 'text-danger border-danger/20 focus:border-danger'
                  : 'text-success border-success/20 focus:border-success'
                  }`}
              />
            </div>
          </div>

          {/* Account Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Conta / Carteira</label>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {accounts.length > 0 ? accounts.map(account => (
                <button
                  key={account.id}
                  type="button"
                  onClick={() => setAccountId(account.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all whitespace-nowrap min-w-fit ${accountId === account.id
                    ? 'bg-primary/10 border-primary text-primary'
                    : 'bg-white dark:bg-card-dark border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                >
                  <div className={`w-3 h-3 rounded-full ${account.color || 'bg-slate-400'}`}></div>
                  <span className="font-medium text-sm">{account.name}</span>
                  {accountId === account.id && <span className="material-symbols-outlined text-base">check_circle</span>}
                </button>
              )) : (
                <div className="text-sm text-slate-400 italic px-2">Nenhuma conta cadastrada.</div>
              )}
            </div>
          </div>

          {/* Category Selector */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Categoria</label>
              <button
                type="button"
                onClick={onAddCategory}
                className="text-xs font-bold text-primary hover:text-primary-dark transition-colors"
              >
                + Nova Categoria
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3 bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setCategoryId(category.id)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${categoryId === category.id
                    ? 'bg-primary/10 text-primary scale-105 font-bold ring-2 ring-primary ring-offset-1 dark:ring-offset-card-dark'
                    : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-colors ${categoryId === category.id ? category.color.replace('bg-', 'bg-') : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    style={categoryId === category.id ? { backgroundColor: 'var(--tw-bg-opacity)' } : {}} // Hacky fallback if color prop is class
                  >
                    {/* If colors are tailwind classes, we usually apply them directly. Assuming category.color is a class like 'bg-red-500' */}
                    <span className={`material-symbols-outlined ${categoryId !== category.id ? '' : 'text-white'}`}
                      style={categoryId === category.id ? {} : { color: '#64748b' }}
                    >
                      {category.icon}
                    </span>
                  </div>
                  <span className="text-[10px] text-center w-full truncate">{category.name}</span>
                </button>
              ))}
            </div>
            {categoryId && (
              <div className="flex items-center gap-2 mt-1 px-1">
                <span className="text-xs text-slate-400">Selecionado:</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {categories.find(c => c.id === categoryId)?.name}
                </span>
              </div>
            )}
          </div>

          {/* Description Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Descrição</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={type === 'despesa' ? 'Ex: Compras no mercado' : 'Ex: Salário mensal'}
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Data</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Hora</label>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className={`fixed bottom-6 left-6 right-6 h-14 font-bold rounded-xl shadow-lg transition-all active:scale-[0.98] mx-auto max-w-md ${type === 'despesa'
              ? 'bg-danger text-white shadow-danger/30 hover:bg-red-600'
              : 'bg-success text-white shadow-success/30 hover:bg-green-600'
              }`}
          >
            {initialData ? 'Salvar Alterações' : type === 'despesa' ? 'Confirmar Despesa' : 'Confirmar Receita'}
          </button>
        </form>
      </main>

      <button
        onClick={onCancel}
        className="w-full text-slate-500 font-bold text-lg py-3 px-6 rounded-xl active:scale-[0.98] transition-all"
      >
        Cancelar
      </button>
    </div>
  );
};


