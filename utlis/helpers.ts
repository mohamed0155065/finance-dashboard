// src/utils/helpers.ts

import { Transaction, Summary } from '@/types';

export const calculateSummary = (transactions: Transaction[]): Summary => {
    const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalBalance = totalIncome - totalExpenses;

    return {
        totalBalance,
        totalIncome,
        totalExpenses,
    };
};

export const getHighestSpendingCategory = (transactions: Transaction[]): string => {
    const expenses = transactions.filter(t => t.type === 'expense');

    const categoryTotals: Record<string, number> = {};

    expenses.forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

    return sorted.length > 0 ? sorted[0][0] : 'None';
};