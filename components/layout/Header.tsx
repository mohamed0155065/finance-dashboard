// src/components/layout/Header.tsx
'use client';

import React from 'react';
import { useAppContext } from '@/context/AppContext';
import { User } from 'lucide-react';

export const Header = () => {
    const { role, setRole } = useAppContext();

    return (
        <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Finance Dashboard
                    </h1>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <User className="w-5 h-5 text-gray-600" />
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value as 'admin' | 'viewer')}
                                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="viewer">Viewer</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};