// src/types/index.ts

export type TransactionType = 'income' | 'expense';

export interface Transaction {
    id: number;
    type: TransactionType;
    amount: number;
    category: string;
    date: string;
}

export interface Summary {
    totalBalance: number;
    totalIncome: number;
    totalExpenses: number;
}

export type Role = 'admin' | 'viewer';