

import React, { useState, useEffect } from 'react';
import { AppView, Transaction, TransactionType, Account } from './types';
// import { INITIAL_TRANSACTIONS } from './constants'; // Removido
import { BottomNav } from './components/BottomNav';
import { DashboardView } from './views/DashboardView';
import { HistoryView } from './views/HistoryView';
import { ReportsView } from './views/ReportsView';
import { AddTransactionView } from './views/AddTransactionView';



import { AddAccountView } from './views/AddAccountView';
import { AddCategoryView } from './views/AddCategoryView';
import { ProfileView } from './views/ProfileView';
import { WalletView } from './views/WalletView';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginView } from './views/LoginView';
import { RegisterView } from './views/RegisterView';
import { supabase } from './lib/supabase';
import { CATEGORIES } from './constants';

const AppContent: React.FC = () => {
  const { session, loading, signOut, user } = useAuth();

  const [currentView, setCurrentView] = useState<AppView>('home');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [customCategories, setCustomCategories] = useState<any[]>([]);
  const [addInitialType, setAddInitialType] = useState<TransactionType>('despesa');
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [isValuesVisible, setIsValuesVisible] = useState(false); // Default hidden for privacy

  // State for editing
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [isAddingAccount, setIsAddingAccount] = useState(false);

  // State for category adding
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  // Combine default and custom categories
  const allCategories = [...CATEGORIES, ...customCategories];

  // Fetch data from Supabase
  useEffect(() => {
    if (session?.user) {
      setCurrentView('home');
      fetchTransactions();
      fetchCategories();
      fetchAccounts();
    }
  }, [session]);

  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false })
        .order('time', { ascending: false });

      if (error) throw error;

      const mappedData: Transaction[] = (data || []).map((t: any) => ({
        ...t,
        paymentMethod: t.payment_method, // Map from DB snake_case to Frontend camelCase
        accountId: t.account_id, // Map from DB snake_case to Frontend camelCase
      }));

      setTransactions(mappedData);
    } catch (error: any) {
      console.error('Error fetching transactions:', error);
      setFetchError('Erro ao carregar transações');
    }
  };

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      setCustomCategories(data || []);
    } catch (error: any) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleAddTransaction = async (newTransaction: Omit<Transaction, 'id'>) => {
    try {
      if (editingTransaction) {
        // Update existing transaction
        const updates = {
          description: newTransaction.description,
          amount: newTransaction.amount,
          type: newTransaction.type,
          category: newTransaction.category,
          date: newTransaction.date,
          time: newTransaction.time,
          payment_method: newTransaction.paymentMethod,
          account_id: newTransaction.accountId,
        };

        const { error } = await supabase
          .from('transactions')
          .update(updates)
          .eq('id', editingTransaction.id)
          .eq('user_id', user?.id);

        if (error) throw error;

        await fetchTransactions(); // Refresh all to keep sort order correct
        setEditingTransaction(null);
        setCurrentView('history'); // Return to history after edit
      } else {
        // Insert new transaction
        const dbTransaction = {
          description: newTransaction.description,
          amount: newTransaction.amount,
          type: newTransaction.type,
          category: newTransaction.category,
          date: newTransaction.date,
          time: newTransaction.time,
          payment_method: newTransaction.paymentMethod,
          account_id: newTransaction.accountId,
          user_id: user?.id,
        };

        const { data, error } = await supabase
          .from('transactions')
          .insert([dbTransaction])
          .select()
          .single();

        if (error) throw error;

        const savedTransaction: Transaction = {
          ...data,
          paymentMethod: data.payment_method,
          accountId: data.account_id,
        };

        setTransactions([savedTransaction, ...transactions]);
        setCurrentView('home');
      }
    } catch (error: any) {
      console.error('Error saving transaction:', error);
      alert('Erro ao salvar transação: ' + error.message);
    }
  };

  const handleDeleteTransaction = async () => {
    if (!editingTransaction) return;

    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', editingTransaction.id)
        .eq('user_id', user?.id);

      if (error) throw error;

      setTransactions(transactions.filter(t => t.id !== editingTransaction.id));
      setEditingTransaction(null);
      setCurrentView('history');
    } catch (error: any) {
      console.error('Error deleting transaction:', error);
      alert('Erro ao excluir transação: ' + error.message);
    }
  };


  const fetchAccounts = async () => {
    try {
      const { data, error } = await supabase
        .from('accounts')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      setAccounts(data || []);
    } catch (error: any) {
      console.error('Error fetching accounts:', error);
    }
  };

  const handleAddAccount = async (newAccount: Omit<Account, 'id'>) => {
    try {
      if (editingAccount) {
        // Update
        const { error } = await supabase
          .from('accounts')
          .update(newAccount)
          .eq('id', editingAccount.id)
          .eq('user_id', user?.id);

        if (error) throw error;

        await fetchAccounts();
        setEditingAccount(null);
        setIsAddingAccount(false);
      } else {
        // Create
        const { error } = await supabase
          .from('accounts')
          .insert([{ ...newAccount, user_id: user?.id }]);

        if (error) throw error;

        await fetchAccounts();
        setIsAddingAccount(false);
      }
    } catch (error: any) {
      console.error('Error saving account:', error);
      alert('Erro ao salvar conta: ' + error.message);
    }
  };

  const handleDeleteAccount = async () => {
    if (!editingAccount) return;
    try {
      const { error } = await supabase
        .from('accounts')
        .delete()
        .eq('id', editingAccount.id)
        .eq('user_id', user?.id);

      if (error) throw error;

      await fetchAccounts();
      setEditingAccount(null);
      setIsAddingAccount(false);
    } catch (error: any) {
      console.error('Error deleting account:', error);
      alert('Erro ao excluir conta: ' + error.message);
    }
  };

  const handleAddCategory = async (newCategory: { name: string, icon: string, color: string }) => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .insert([{
          ...newCategory,
          user_id: user?.id
        }])
        .select()
        .single();

      if (error) throw error;

      setCustomCategories([...customCategories, data]);
      setIsAddingCategory(false);
    } catch (error: any) {
      console.error('Error adding category:', error);
      alert('Erro ao adicionar categoria: ' + error.message);
    }
  };

  const openAdd = (type: TransactionType = 'despesa') => {
    setAddInitialType(type);
    setEditingTransaction(null);
    setCurrentView('add');
  };

  const openEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setCurrentView('add');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background-light dark:bg-background-dark">
        <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!session) {
    return authView === 'login' ? (
      <LoginView onRegisterClick={() => setAuthView('register')} />
    ) : (
      <RegisterView onLoginClick={() => setAuthView('login')} />
    );
  }

  const renderView = () => {
    if (isAddingAccount) {
      return (
        <AddAccountView
          initialData={editingAccount}
          onSave={handleAddAccount}
          onDelete={editingAccount ? handleDeleteAccount : undefined}
          onCancel={() => {
            setIsAddingAccount(false);
            setEditingAccount(null);
          }}
        />
      );
    }

    if (isAddingCategory) {
      return (
        <AddCategoryView
          onSave={handleAddCategory}
          onCancel={() => setIsAddingCategory(false)}
        />
      );
    }

    switch (currentView) {
      case 'home':
        return (
          <>
            <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                </div>
                <div>
                  <h1 className="text-base font-bold leading-tight">Fluxo de Caixa</h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Olá, {user?.email?.split('@')[0]}</p>
                </div>
              </div>
              <button
                onClick={signOut}
                className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white"
                title="Sair"
              >
                <span className="material-symbols-outlined">logout</span>
              </button>
            </header>

            {fetchError && (
              <div className="mx-4 mt-4 p-3 text-sm text-red-500 bg-red-100 rounded-lg dark:bg-red-900/20">
                {fetchError}
              </div>
            )}

            <DashboardView
              transactions={transactions}
              onAddTransaction={openAdd}
              onViewAll={() => setCurrentView('history')}
              isValuesVisible={isValuesVisible}
              onTogglePrivacy={() => setIsValuesVisible(!isValuesVisible)}
            />
          </>
        );
      case 'history':
        return (
          <HistoryView
            transactions={transactions}
            onBack={() => setCurrentView('home')}
            onSelectTransaction={openEdit}
          />
        );

      case 'reports':
        return <ReportsView transactions={transactions} categories={allCategories} />;
      case 'add':
        return (
          <AddTransactionView
            initialType={addInitialType}
            initialData={editingTransaction}
            categories={allCategories}
            accounts={accounts}
            onSave={handleAddTransaction}
            onDelete={editingTransaction ? handleDeleteTransaction : undefined}
            onAddCategory={() => setIsAddingCategory(true)}
            onCancel={() => {
              setEditingTransaction(null);
              setCurrentView(editingTransaction ? 'history' : 'home');
            }}
          />
        );
      case 'profile':
        return <ProfileView onBack={() => setCurrentView('home')} />;

      case 'wallet':
        return (
          <WalletView
            transactions={transactions}
            accounts={accounts}
            onAddAccount={() => {
              setEditingAccount(null);
              setIsAddingAccount(true);
            }}
            onEditAccount={(account) => {
              setEditingAccount(account);
              setIsAddingAccount(true);
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white overflow-x-hidden">
      <div className="max-w-md mx-auto relative min-h-screen shadow-2xl bg-background-light dark:bg-background-dark">
        {renderView()}
        {currentView !== 'add' && !isAddingCategory && !isAddingAccount && (
          <BottomNav currentView={currentView} onViewChange={setCurrentView} />
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;

