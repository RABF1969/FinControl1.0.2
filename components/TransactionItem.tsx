
import React from 'react';
import { Transaction } from '../types';
import { CATEGORIES } from '../constants';
import { formatCurrency } from '../utils';

interface TransactionItemProps {
  transaction: Transaction;
  onClick?: () => void;
  showDetails?: boolean;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction, onClick, showDetails = false }) => {
  const category = CATEGORIES.find(c => c.id === transaction.category) || CATEGORIES[CATEGORIES.length - 1];
  const isIncome = transaction.type === 'receita';

  return (
    <div 
      onClick={onClick}
      className="flex items-center justify-between p-4 rounded-xl bg-card-light dark:bg-card-dark border border-slate-100 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer group"
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full ${category.color} bg-opacity-10 dark:bg-opacity-20 flex items-center justify-center text-${category.color.split('-')[1]}-600 dark:text-${category.color.split('-')[1]}-400 group-hover:scale-110 transition-transform`}>
          <span className="material-symbols-outlined">{category.icon}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-base font-bold text-slate-900 dark:text-white truncate max-w-[140px] md:max-w-none">
            {transaction.description}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {showDetails ? `${category.name} • ` : ''}{transaction.time}
          </span>
        </div>
      </div>
      <div className="text-right">
        <span className={`text-base font-bold ${isIncome ? 'text-success' : 'text-slate-900 dark:text-white'}`}>
          {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
        </span>
        {transaction.paymentMethod && (
          <div className="flex items-center justify-end gap-1 mt-0.5 opacity-60">
             <span className="material-symbols-outlined text-[14px]">
               {transaction.paymentMethod === 'Pix' ? 'account_balance' : 'credit_card'}
             </span>
             <span className="text-[10px] font-medium">{transaction.paymentMethod}</span>
          </div>
        )}
      </div>
    </div>
  );
};
