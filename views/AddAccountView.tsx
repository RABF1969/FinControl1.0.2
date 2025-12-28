
import React, { useState, useEffect } from 'react';
import { Account } from '../types';

interface AddAccountViewProps {
    initialData?: Account | null;
    onSave: (account: Omit<Account, 'id'>) => void;
    onDelete?: () => void;
    onCancel: () => void;
}

export const AddAccountView: React.FC<AddAccountViewProps> = ({
    initialData,
    onSave,
    onDelete,
    onCancel,
}) => {
    const [name, setName] = useState(initialData?.name || '');
    const [type, setType] = useState<'bank' | 'cash' | 'investment'>(initialData?.type || 'bank');
    const [balance, setBalance] = useState(initialData?.balance?.toString() || '');
    const [color, setColor] = useState(initialData?.color || 'bg-slate-800');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            name,
            type,
            balance: Number(balance) || 0,
            color,
        });
    };

    const colors = [
        'bg-slate-800', // Default/Investment
        'bg-[#820ad1]', // Nubank Purple
        'bg-[#ff7a00]', // Inter Orange
        'bg-green-600', // Cash Green
        'bg-blue-600',  // Generic Blue
        'bg-red-600',   // Generic Red
        'bg-yellow-500', // Generic Yellow
        'bg-indigo-600', // Generic Indigo
    ];

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
            <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md sticky top-0 z-10">
                <button onClick={onCancel} className="p-2 -ml-2 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-lg font-bold text-slate-900 dark:text-white">
                    {initialData ? 'Editar Conta' : 'Nova Conta'}
                </h1>
                {initialData && onDelete ? (
                    <button onClick={onDelete} className="p-2 -mr-2 text-danger hover:text-red-700 transition-colors">
                        <span className="material-symbols-outlined">delete</span>
                    </button>
                ) : (
                    <div className="w-10"></div>
                )}
            </header>

            <main className="flex-1 p-4">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-md mx-auto">
                    {/* Balance Input */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Saldo Atual</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">R$</span>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={balance}
                                onChange={(e) => setBalance(e.target.value)}
                                placeholder="0,00"
                                className="w-full pl-12 pr-4 py-4 rounded-xl text-3xl font-bold bg-white dark:bg-card-dark border-2 border-transparent focus:border-primary outline-none transition-all shadow-sm placeholder:text-slate-300 dark:text-white"
                            />
                        </div>
                    </div>

                    {/* Name Input */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Nome da Conta</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ex: Nubank, Carteira..."
                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
                        />
                    </div>

                    {/* Type Selection */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Tipo</label>
                        <div className="grid grid-cols-3 gap-2">
                            <button
                                type="button"
                                onClick={() => setType('bank')}
                                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${type === 'bank'
                                        ? 'border-primary bg-primary/5 text-primary'
                                        : 'border-transparent bg-white dark:bg-card-dark text-slate-500'
                                    }`}
                            >
                                <span className="material-symbols-outlined">account_balance</span>
                                <span className="text-xs font-bold">Banco</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setType('cash')}
                                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${type === 'cash'
                                        ? 'border-primary bg-primary/5 text-primary'
                                        : 'border-transparent bg-white dark:bg-card-dark text-slate-500'
                                    }`}
                            >
                                <span className="material-symbols-outlined">payments</span>
                                <span className="text-xs font-bold">Dinheiro</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setType('investment')}
                                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${type === 'investment'
                                        ? 'border-primary bg-primary/5 text-primary'
                                        : 'border-transparent bg-white dark:bg-card-dark text-slate-500'
                                    }`}
                            >
                                <span className="material-symbols-outlined">trending_up</span>
                                <span className="text-xs font-bold">Investimento</span>
                            </button>
                        </div>
                    </div>

                    {/* Color Selection */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Cor</label>
                        <div className="flex flex-wrap gap-3">
                            {colors.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setColor(c)}
                                    className={`w-10 h-10 rounded-full ${c} transition-transform hover:scale-110 flex items-center justify-center ${color === c ? 'ring-2 ring-offset-2 ring-primary dark:ring-offset-background-dark' : ''
                                        }`}
                                >
                                    {color === c && <span className="material-symbols-outlined text-white text-sm">check</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="mt-4 w-full h-14 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:bg-primary-dark active:scale-[0.98] transition-all"
                    >
                        {initialData ? 'Salvar Alterações' : 'Criar Conta'}
                    </button>
                </form>
            </main>
        </div>
    );
};
