
import React, { useState } from 'react';
import { Category } from '../types';

interface AddCategoryViewProps {
    onSave: (category: Omit<Category, 'id'>) => void;
    onCancel: () => void;
}

const CATEGORY_ICONS = [
    'restaurant', 'directions_car', 'home', 'movie', 'medical_services',
    'work', 'trending_up', 'attach_money', 'shopping_cart', 'flight',
    'pets', 'school', 'fitness_center', 'sports_esports', 'local_bar',
    'child_friendly', 'build', 'local_shipping', 'savings', 'favorite'
];

const CATEGORY_COLORS = [
    'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-yellow-500',
    'bg-lime-500', 'bg-green-500', 'bg-emerald-500', 'bg-teal-500',
    'bg-cyan-500', 'bg-sky-500', 'bg-blue-500', 'bg-indigo-500',
    'bg-violet-500', 'bg-purple-500', 'bg-fuchsia-500', 'bg-pink-500',
    'bg-rose-500', 'bg-slate-500'
];

export const AddCategoryView: React.FC<AddCategoryViewProps> = ({ onSave, onCancel }) => {
    const [name, setName] = useState('');
    const [icon, setIcon] = useState('shopping_cart');
    const [color, setColor] = useState('bg-blue-500');

    const handleSave = () => {
        if (!name) return;
        onSave({ name, icon, color });
    };

    return (
        <div className="fixed inset-0 bg-background-light dark:bg-background-dark z-[60] flex flex-col max-w-md mx-auto h-screen overflow-hidden">
            <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-800 shrink-0">
                <button onClick={onCancel} className="flex items-center justify-center size-10 rounded-full text-slate-500">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="text-lg font-bold flex-1 text-center">Nova Categoria</h2>
                <div className="w-10"></div>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-6 space-y-8 pb-32">
                <div className="flex flex-col items-center justify-center py-6">
                    <div className={`w-20 h-20 rounded-full ${color} flex items-center justify-center text-white mb-4 shadow-lg transition-colors`}>
                        <span className="material-symbols-outlined text-4xl">{icon}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-500">Pré-visualização</p>
                </div>

                <div className="space-y-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nome da Categoria</label>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl border-none bg-white dark:bg-surface-dark py-4 px-4 text-base font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary/50 shadow-sm"
                            placeholder="Ex: Assinaturas, Dívidas..."
                            type="text"
                            autoFocus
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Ícone</label>
                        <div className="grid grid-cols-5 gap-3">
                            {CATEGORY_ICONS.map(i => (
                                <button
                                    key={i}
                                    onClick={() => setIcon(i)}
                                    className={`aspect-square rounded-xl flex items-center justify-center transition-all ${icon === i ? 'bg-primary text-white shadow-md scale-110' : 'bg-white dark:bg-surface-dark text-slate-500 hover:bg-slate-50 dark:hover:bg-surface-dark/80'}`}
                                >
                                    <span className="material-symbols-outlined">{i}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Cor</label>
                        <div className="grid grid-cols-6 gap-3">
                            {CATEGORY_COLORS.map(c => (
                                <button
                                    key={c}
                                    onClick={() => setColor(c)}
                                    className={`aspect-square rounded-full transition-all ${c} ${color === c ? 'ring-4 ring-offset-2 ring-primary scale-110 dark:ring-offset-background-dark' : 'hover:scale-110 opacity-80 hover:opacity-100'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-white via-white to-transparent dark:from-background-dark dark:via-background-dark pt-8 pb-6 px-4 z-20">
                <button
                    onClick={handleSave}
                    disabled={!name}
                    className="w-full bg-primary hover:bg-blue-600 text-white font-bold text-lg py-4 px-6 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="material-symbols-outlined">check</span>
                    Criar Categoria
                </button>
            </div>
        </div>
    );
};
