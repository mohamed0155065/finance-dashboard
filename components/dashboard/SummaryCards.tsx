// components/dashboard/SummaryCards.tsx
// Displays summary cards for total balance, income, and expenses

'use client';

import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { calculateSummary } from '@/utlis/helpers';
import { Card } from '@/components/ui/card';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

export const SummaryCards = () => {
    const { transactions } = useAppContext();
    const summary = calculateSummary(transactions);

    const cards = [
        {
            title: 'Total Balance',
            value: summary.totalBalance,
            icon: Wallet,
            color: 'text-blue-600 dark:text-blue-400',
            bgColor: 'bg-blue-50 dark:bg-blue-900/20',
        },
        {
            title: 'Total Income',
            value: summary.totalIncome,
            icon: TrendingUp,
            color: 'text-green-600 dark:text-green-400',
            bgColor: 'bg-green-50 dark:bg-green-900/20',
        },
        {
            title: 'Total Expenses',
            value: summary.totalExpenses,
            icon: TrendingDown,
            color: 'text-red-600 dark:text-red-400',
            bgColor: 'bg-red-50 dark:bg-red-900/20',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {cards.map((card, index) => (
                <Card key={index}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                {card.title}
                            </p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                ${card.value.toLocaleString()}
                            </p>
                        </div>
                        <div className={`p-3 rounded-full ${card.bgColor}`}>
                            <card.icon className={`w-6 h-6 ${card.color}`} />
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};