import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  dir?: 'rtl' | 'ltr';
}

export function Card({ children, className = '', title, dir = 'rtl' }: CardProps) {
  return (
    <div className={`bg-mafia-card border border-mafia-border rounded-lg p-6 ${className}`} dir={dir}>
      {title && (
        <h3 className="text-xl font-semibold text-mafia-text mb-4">{title}</h3>
      )}
      {children}
    </div>
  );
}

