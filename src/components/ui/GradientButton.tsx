import { ButtonHTMLAttributes, ReactNode } from 'react';

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  children: ReactNode;
}

const variantClasses = {
  primary:
    'bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light border-mafia-primary/30 hover:border-mafia-primary-light',
  secondary:
    'bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 border-purple-500/30 hover:border-purple-400',
  accent:
    'bg-gradient-to-r from-mafia-accent-dark to-mafia-accent hover:from-mafia-accent hover:to-yellow-400 border-mafia-accent/50 hover:border-mafia-accent',
  purple:
    'bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 border-purple-500/30 hover:border-purple-400',
};

const sizeClasses = {
  sm: 'py-2 px-4 text-sm',
  md: 'py-3 px-6 text-base',
  lg: 'py-5 px-6 text-lg',
};

export function GradientButton({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  children,
  className = '',
  ...props
}: GradientButtonProps) {
  const baseClasses =
    'text-white rounded-xl shadow-lg hover:shadow-xl transition-all border-2 cursor-pointer font-semibold flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg';

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </button>
  );
}

