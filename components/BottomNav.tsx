
import React from 'react';
import { AppView } from '../types';

interface BottomNavProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-card-light dark:bg-card-dark border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-40">
      <div className="flex justify-between items-center h-16 max-w-md mx-auto">
        <button
          onClick={() => onViewChange('home')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${currentView === 'home' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${currentView === 'home' ? 'filled-icon' : ''}`}>home</span>
          <span className="text-[10px] font-bold">Início</span>
        </button>
        <button
          onClick={() => onViewChange('reports')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${currentView === 'reports' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${currentView === 'reports' ? 'filled-icon' : ''}`}>pie_chart</span>
          <span className="text-[10px] font-medium">Relatórios</span>
        </button>

        <div className="relative -top-6">
          <button
            onClick={() => onViewChange('add')}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:scale-105 transition-transform border-4 border-background-light dark:border-background-dark"
          >
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
        </div>


        <button
          onClick={() => onViewChange('wallet')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${currentView === 'wallet' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${currentView === 'wallet' ? 'filled-icon' : ''}`}>account_balance_wallet</span>
          <span className="text-[10px] font-medium">Carteira</span>
        </button>
        <button
          onClick={() => onViewChange('profile')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${currentView === 'profile' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${currentView === 'profile' ? 'filled-icon' : ''}`}>person</span>
          <span className="text-[10px] font-medium">Perfil</span>
        </button>
      </div>
    </nav>
  );
};
