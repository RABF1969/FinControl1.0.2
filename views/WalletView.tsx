
import React, { useMemo } from 'react';
import { formatCurrency } from '../utils';
import { Transaction, Account } from '../types';

interface WalletViewProps {
    transactions: Transaction[];
    accounts: Account[];
    onAddAccount: () => void;
    onEditAccount: (account: Account) => void;
}

export const WalletView: React.FC<WalletViewProps> = ({ transactions, accounts, onAddAccount, onEditAccount }) => {

    // Calculate total balance from transactions + initial account balances
    // Actually, 'Total Patrimony' usually means Sum(All Current Account Balances)
    // But let's keep the logic consistent with what the user expects.

    const accountsWithRealBalance = useMemo(() => {
        return accounts.map(account => {
            const accountTransactions = transactions.filter(t => t.accountId === account.id);
            const balanceChange = accountTransactions.reduce((acc, t) => {
                return t.type === 'receita' ? acc + t.amount : acc - t.amount;
            }, 0);
            return {
                ...account,
                currentBalance: account.balance + balanceChange
            };
        });
    }, [accounts, transactions]);

    const realTotalBalance = useMemo(() => {
        return accountsWithRealBalance.reduce((acc, account) => acc + account.currentBalance, 0);
    }, [accountsWithRealBalance]);

    // Format currency helper
    const userTotalBalance = realTotalBalance;

    return (
        <div className="flex flex-col min-h-screen pb-24 max-w-md mx-auto w-full bg-gray-50 dark:bg-background-dark">
            <header className="sticky top-0 z-20 flex items-center justify-between bg-white/90 dark:bg-background-dark/90 backdrop-blur-md p-4 border-b border-gray-200 dark:border-gray-800/50">
                <h2 className="text-xl font-extrabold leading-tight tracking-tight">Minha Carteira</h2>
                <button
                    onClick={onAddAccount}
                    className="flex items-center justify-center rounded-full h-10 w-10 text-primary hover:bg-primary/10 transition-colors"
                >
                    <span className="material-symbols-outlined">add</span>
                </button>
            </header>

            <main className="flex-1 px-4 py-6 space-y-6">
                {/* Total Balance Card */}
                <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-xl shadow-slate-900/10">

                    <p className="text-slate-400 text-sm font-medium mb-1">Patrimônio Total</p>
                    <h1 className="text-4xl font-bold tracking-tight mb-4">{formatCurrency(userTotalBalance)}</h1>
                    <div className="flex gap-3">
                        <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                            <span className="material-symbols-outlined text-sm text-green-400">arrow_upward</span>
                            <span className="text-xs font-medium">+2.5%</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                            <span className="material-symbols-outlined text-sm">calendar_today</span>
                            <span className="text-xs font-medium">Hoje</span>
                        </div>
                    </div>
                </div>

                {/* Accounts List */}
                <section>
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4 px-1">Minhas Contas</h3>
                    <div className="grid gap-4">
                        {accountsWithRealBalance.map(account => (
                            <div
                                key={account.id}
                                onClick={() => onEditAccount(account)}
                                className="flex items-center justify-between p-4 bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-full ${account.color || 'bg-slate-500'} flex items-center justify-center text-white shadow-sm`}>
                                        <span className="material-symbols-outlined text-xl">
                                            {account.type === 'cash' ? 'payments' : account.type === 'investment' ? 'trending_up' : 'account_balance'}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white">{account.name}</h4>
                                        <p className="text-xs text-slate-500 capitalize">{account.type === 'cash' ? 'Dinheiro' : account.type === 'investment' ? 'Investimento' : 'Conta Corrente'}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-slate-900 dark:text-white">{formatCurrency(account.currentBalance)}</p>
                                    <p className="text-xs text-slate-400">Disponível</p>
                                </div>
                            </div>
                        ))}
                        {accounts.length === 0 && (
                            <div className="text-center py-8 text-slate-400">
                                <p>Nenhuma conta cadastrada.</p>
                                <button onClick={onAddAccount} className="text-primary font-bold mt-2">Cadastrar conta</button>
                            </div>
                        )}
                    </div>
                </section>

                {/* Budget Goals Placeholder */}
                <section>
                    <div className="flex justify-between items-center mb-4 px-1">
                        <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">Metas Mensais</h3>
                        <button className="text-xs font-bold text-primary">Ver tudo</button>
                    </div>
                    <div className="bg-white dark:bg-card-dark p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                        <div className="flex justify-between items-end mb-2">
                            <div>
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Limite de Gastos</p>
                                <p className="text-xs text-slate-500">R$ 2.450,00 de R$ 3.000,00</p>
                            </div>
                            <span className="text-sm font-bold text-orange-500">81%</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-700 h-3 rounded-full overflow-hidden">
                            <div className="bg-orange-500 h-full rounded-full w-[81%] shadow-sm"></div>
                        </div>
                        <p className="text-xs text-slate-400 mt-3 text-center">Faltam R$ 550,00 para atingir o limite.</p>
                    </div>
                </section>
            </main>
        </div>
    );
};
