// src/app/page.tsx
'use client';

import { Header } from '@/components/layout/Header';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { BalanceChart } from '@/components/dashboard/BalanceChart';
import { SpendingChart } from '@/components/dashboard/SpendingChart';
import { TransactionFilters } from '@/components/transactions/TransactionFilters';
import { TransactionList } from '@/components/transactions/TransactionList';
import { Insights } from '@/components/dashboard/Insights';
import { AddTransactionForm } from '@/components/transactions/AddTransactionForm';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">

      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SummaryCards />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BalanceChart />
          <SpendingChart />
        </div>

        <div className="mb-8">
          <Insights />
        </div>

        <div>
          <AddTransactionForm />
          <TransactionFilters />
          <TransactionList />
        </div>
      </main>
    </div>
  );
}