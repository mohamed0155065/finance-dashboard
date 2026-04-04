// components/transactions/TransactionList.tsx
// Displays a filterable and sortable list of transactions

'use client';

import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Card } from '@/components/ui/card';
import { ArrowUpCircle, ArrowDownCircle, Trash2 } from 'lucide-react';

export const TransactionList = () => {
    const { transactions, role, deleteTransaction, searchQuery, categoryFilter } = useAppContext();

    // Apply search and category filters
    const filteredTransactions = transactions.filter(t => {
        const matchesSearch = t.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = categoryFilter === '' || t.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    // Sort by date (newest first)
    const sortedTransactions = [...filteredTransactions].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
        <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Recent Transactions
            </h3>

            {sortedTransactions.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                    No transactions found
                </p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Date</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Category</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Type</th>
                                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Amount</th>
                                {role === 'admin' && (
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Actions</th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {sortedTransactions.map((transaction) => (
                                <tr key={transaction.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-gray-100">
                                        {new Date(transaction.date).toLocaleDateString()}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-gray-100">
                                        {transaction.category}
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-2">
                                            {transaction.type === 'income' ? (
                                                <>
                                                    <ArrowUpCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                                                    <span className="text-sm text-green-600 dark:text-green-400">Income</span>
                                                </>
                                            ) : (
                                                <>
                                                    <ArrowDownCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                                                    <span className="text-sm text-red-600 dark:text-red-400">Expense</span>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                    <td className={`py-3 px-4 text-sm font-semibold text-right ${transaction.type === 'income'
                                            ? 'text-green-600 dark:text-green-400'
                                            : 'text-red-600 dark:text-red-400'
                                        }`}>
                                        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                                    </td>
                                    {role === 'admin' && (
                                        <td className="py-3 px-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => deleteTransaction(transaction.id)}
                                                    className="p-1 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </Card>
    );
};