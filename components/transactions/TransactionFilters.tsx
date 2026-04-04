// components/transactions/TransactionFilters.tsx
// Search and filter controls for transactions

'use client';

import React from 'react';
import { useAppContext } from '@/context/AppContext';
import { Search, Filter } from 'lucide-react';

export const TransactionFilters = () => {
    const { searchQuery, setSearchQuery, categoryFilter, setCategoryFilter, transactions } = useAppContext();

    // Get unique categories from all transactions
    const categories = Array.from(new Set(transactions.map(t => t.category)));

    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Search input */}
            <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Category filter dropdown */}
            <div className="sm:w-64 relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};