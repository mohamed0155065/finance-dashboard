// src/data/mockData.ts

import { Transaction } from '@/types';

export const mockTransactions: Transaction[] = [
    {
        id: 1,
        type: 'income',
        amount: 5000,
        category: 'Salary',
        date: '2024-01-01',
    },
    {
        id: 2,
        type: 'expense',
        amount: 1200,
        category: 'Rent',
        date: '2024-01-05',
    },
    {
        id: 3,
        type: 'expense',
        amount: 300,
        category: 'Groceries',
        date: '2024-01-08',
    },
    {
        id: 4,
        type: 'expense',
        amount: 150,
        category: 'Transport',
        date: '2024-01-10',
    },
    {
        id: 5,
        type: 'income',
        amount: 1500,
        category: 'Freelance',
        date: '2024-01-15',
    },
    {
        id: 6,
        type: 'expense',
        amount: 200,
        category: 'Entertainment',
        date: '2024-01-18',
    },
    {
        id: 7,
        type: 'expense',
        amount: 100,
        category: 'Shopping',
        date: '2024-01-20',
    },
    {
        id: 8,
        type: 'income',
        amount: 800,
        category: 'Bonus',
        date: '2024-01-25',
    },
];