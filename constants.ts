
import { Category, Transaction } from './types';

export const CATEGORIES: Category[] = [
  { id: 'alimentacao', name: 'Alimentação', icon: 'restaurant', color: 'bg-orange-500' },
  { id: 'transporte', name: 'Transporte', icon: 'directions_car', color: 'bg-red-500' },
  { id: 'moradia', name: 'Moradia', icon: 'home', color: 'bg-blue-500' },
  { id: 'lazer', name: 'Lazer', icon: 'movie', color: 'bg-purple-500' },
  { id: 'saude', name: 'Saúde', icon: 'medical_services', color: 'bg-emerald-500' },
  { id: 'servicos', name: 'Serviços', icon: 'work', color: 'bg-sky-500' },
  { id: 'rendimentos', name: 'Rendimentos', icon: 'trending_up', color: 'bg-purple-600' },
  { id: 'outros', name: 'Outros', icon: 'attach_money', color: 'bg-emerald-600' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    description: 'Supermercado Extra',
    amount: 450.00,
    type: 'despesa',
    category: 'alimentacao',
    date: '2023-10-27',
    time: '14:30',
    paymentMethod: 'Crédito'
  },
  {
    id: '2',
    description: 'Salário Mensal',
    amount: 5000.00,
    type: 'receita',
    category: 'servicos',
    date: '2023-10-26',
    time: '09:00',
    paymentMethod: 'Pix'
  },
  {
    id: '3',
    description: 'Posto Shell',
    amount: 200.00,
    type: 'despesa',
    category: 'transporte',
    date: '2023-10-26',
    time: '18:45',
    paymentMethod: 'Débito'
  },
  {
    id: '4',
    description: 'Cinema Kinoplex',
    amount: 85.00,
    type: 'despesa',
    category: 'lazer',
    date: '2023-10-26',
    time: '20:00',
    paymentMethod: 'Crédito'
  },
  {
    id: '5',
    description: 'Rendimentos',
    amount: 85.50,
    type: 'receita',
    category: 'rendimentos',
    date: '2023-10-22',
    time: '16:20',
    paymentMethod: 'Conta'
  },
  {
    id: '6',
    description: 'Conta de Luz',
    amount: 120.00,
    type: 'despesa',
    category: 'moradia',
    date: '2023-10-24',
    time: '10:15',
    paymentMethod: 'Débito'
  }
];
