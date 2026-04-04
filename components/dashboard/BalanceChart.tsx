// components/dashboard/BalanceChart.tsx
// Displays balance trend over time using a line chart

'use client';

import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const BalanceChart = () => {
    const { transactions } = useAppContext();

    // Calculate cumulative balance over time
    const chartData = transactions
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .reduce((acc: any[], transaction) => {
            const lastBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0;
            const change = transaction.type === 'income' ? transaction.amount : -transaction.amount;

            acc.push({
                date: new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                balance: lastBalance + change,
            });

            return acc;
        }, []);

    return (
        <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Balance Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </Card>
    );
};