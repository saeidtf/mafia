import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseClasses = 'font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-mafia-dark';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white focus:ring-mafia-primary shadow-md border-2 border-mafia-primary/50',
    secondary: 'bg-mafia-card hover:bg-mafia-card-hover text-mafia-text border-2 border-mafia-border hover:border-mafia-border-light focus:ring-mafia-border opacity-70',
    danger: 'bg-mafia-danger hover:bg-red-600 text-white focus:ring-red-500 shadow-md border-2 border-red-500/50',
    ghost: 'bg-transparent hover:bg-mafia-card text-mafia-text focus:ring-mafia-border',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

