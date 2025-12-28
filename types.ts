
export type TransactionType = 'receita' | 'despesa';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Account {
  id: string;
  name: string;
  type: 'bank' | 'cash' | 'investment';
  balance: number;
  color: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // ISO string
  time: string;
  paymentMethod?: string;
  accountId?: string;
}

export type AppView = 'home' | 'history' | 'reports' | 'wallet' | 'profile' | 'add';
