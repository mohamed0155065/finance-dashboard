// components/ui/Card.tsx
// Reusable card component with dark mode support

import React, { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
    return (
        <div className={`bg-white dark:bg-gray-800 dark:border-gray-700 rounded-lg shadow-md p-6 border border-transparent transition-colors ${className}`}>
            {children}
        </div>
    );
};