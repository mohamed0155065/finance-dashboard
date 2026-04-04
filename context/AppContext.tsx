// context/AppContext.tsx
// Global state management for transactions, filters, and user role

'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Transaction, Role } from '../types';
import { mockTransactions } from '@/data/mockDate';

interface AppContextType {
    transactions: Transaction[];
    role: Role;
    searchQuery: string;
    categoryFilter: string;
    addTransaction: (transaction: Transaction) => void;
    editTransaction: (transaction: Transaction) => void;
    deleteTransaction: (id: number) => void;
    setRole: (role: Role) => void;
    setSearchQuery: (query: string) => void;
    setCategoryFilter: (category: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
    const [role, setRole] = useState<Role>('viewer');
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');

    const addTransaction = (transaction: Transaction) => {
        setTransactions([...transactions, transaction]);
    };

    const editTransaction = (updatedTransaction: Transaction) => {
        setTransactions(
            transactions.map(t =>
                t.id === updatedTransaction.id ? updatedTransaction : t
            )
        );
    };

    const deleteTransaction = (id: number) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    return (
        <AppContext.Provider
            value={{
                transactions,
                role,
                searchQuery,
                categoryFilter,
                addTransaction,
                editTransaction,
                deleteTransaction,
                setRole,
                setSearchQuery,
                setCategoryFilter,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

// Custom hook to use the app context
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider');
    }
    return context;
};