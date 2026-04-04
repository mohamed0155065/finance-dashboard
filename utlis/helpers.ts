// utils/helpers.ts
// Helper functions for financial calculations and data analysis

import { Transaction, Summary } from '../types';

// Calculate total balance, income, and expenses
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

// Find the category with the highest spending
export const getHighestSpendingCategory = (transactions: Transaction[]): string => {
    const expenses = transactions.filter(t => t.type === 'expense');

    const categoryTotals: Record<string, number> = {};

    expenses.forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

    return sorted.length > 0 ? sorted[0][0] : 'None';
};