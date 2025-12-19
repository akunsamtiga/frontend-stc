import React from 'react';
import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  padding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, title, padding = true }) => {
  return (
    <div className={clsx('bg-white rounded-lg shadow-md', padding && 'p-6', className)}>
      {title && <h3 className="text-xl font-bold mb-4">{title}</h3>}
      {children}
    </div>
  );
};
