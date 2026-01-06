import { Role } from '../types/role';

interface RoleIconProps {
  role: Role;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const categoryColors = {
  Mafia: 'bg-gradient-to-br from-purple-600 to-purple-800',
  Town: 'bg-gradient-to-br from-mafia-primary to-mafia-primary-dark',
  Neutral: 'bg-gradient-to-br from-mafia-accent to-mafia-accent-dark',
  Scenario: 'bg-gradient-to-br from-indigo-600 to-indigo-800',
};

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-16 h-16 text-base',
};

export function RoleIcon({ role, size = 'md', className = '' }: RoleIconProps) {
  const colorClass = categoryColors[role.category] || 'bg-gray-600';
  
  return (
    <div
      className={`${sizeClasses[size]} ${colorClass} rounded-full flex items-center justify-center text-white font-bold ${className}`}
      title={role.name}
    >
      {role.name.charAt(0).toUpperCase()}
    </div>
  );
}

