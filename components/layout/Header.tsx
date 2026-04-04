// components/layout/Header.tsx
// Main header with theme toggle and role selector

'use client';

import React, { useState, useEffect } from 'react';
import { useAppContext } from '@/context/AppContext';
import { User, Moon, Sun } from 'lucide-react';

export const Header = () => {
    const { role, setRole } = useAppContext();
    const [isDark, setIsDark] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Load saved theme preference on mount
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        }
        setMounted(true);
    }, []);

    // Toggle between dark and light mode
    const toggleTheme = () => {
        setIsDark((prev) => {
            const newValue = !prev;

            if (newValue) {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            }

            return newValue;
        });
    };

    return (
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Finance Dashboard
                    </h1>

                    <div className="flex items-center gap-4">
                        {/* Theme toggle button */}
                        {mounted && (
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                aria-label="Toggle theme"
                            >
                                {isDark ? (
                                    <Sun className="w-5 h-5 text-gray-300" />
                                ) : (
                                    <Moon className="w-5 h-5 text-gray-600" />
                                )}
                            </button>
                        )}

                        {/* Role selector */}
                        <div className="flex items-center gap-2">
                            <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value as 'admin' | 'viewer')}
                                className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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