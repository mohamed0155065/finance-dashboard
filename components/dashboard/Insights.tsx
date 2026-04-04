// components/dashboard/Insights.tsx
// Shows financial insights like highest spending category and monthly comparison

'use client';

import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Card } from '@/components/ui/card';
import { getHighestSpendingCategory } from '@/utlis/helpers';
import { TrendingUp, DollarSign } from 'lucide-react';

export const Insights = () => {
    const { transactions } = useAppContext();

    const highestCategory = getHighestSpendingCategory(transactions);

    const currentMonth = new Date().getMonth();
    const lastMonth = currentMonth - 1;

    // Calculate current month expenses
    const currentMonthExpenses = transactions
        .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === currentMonth)
        .reduce((sum, t) => sum + t.amount, 0);

    // Calculate last month expenses
    const lastMonthExpenses = transactions
        .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === lastMonth)
        .reduce((sum, t) => sum + t.amount, 0);

    // Calculate percentage change
    const percentageChange = lastMonthExpenses > 0
        ? ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
        : 0;

    return (
        <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Financial Insights
            </h3>

            <div className="space-y-4">
                {/* Highest spending category */}
                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                    <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            Highest Spending Category
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                            You spend most on <span className="font-semibold text-blue-600 dark:text-blue-400">{highestCategory}</span>
                        </p>
                    </div>
                </div>

                {/* Monthly comparison */}
                <div className="flex items-start gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5" />
                    <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            Monthly Comparison
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                            {percentageChange > 0 ? (
                                <span className="text-red-600 dark:text-red-400">
                                    Spending increased by {percentageChange.toFixed(1)}% from last month
                                </span>
                            ) : percentageChange < 0 ? (
                                <span className="text-green-600 dark:text-green-400">
                                    Spending decreased by {Math.abs(percentageChange).toFixed(1)}% from last month
                                </span>
                            ) : (
                                <span>Spending remained the same as last month</span>
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </Card>
    );
};