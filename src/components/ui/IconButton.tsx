import { ButtonHTMLAttributes } from 'react';

type IconType = 'settings' | 'back' | 'close' | 'check';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconType;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const iconPaths: Record<IconType, { path1: string; path2?: string }> = {
  settings: {
    path1:
      'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
    path2: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z',
  },
  back: { path1: 'M15 19l-7-7 7-7' },
  close: { path1: 'M6 18L18 6', path2: 'M6 6l12 12' },
  check: { path1: 'M5 13l4 4L19 7' },
};

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export function IconButton({
  icon,
  size = 'md',
  label,
  className = '',
  ...props
}: IconButtonProps) {
  const iconData = iconPaths[icon];

  return (
    <button
      className={`inline-flex items-center justify-center transition-colors ${className}`}
      aria-label={label}
      {...props}
    >
      <svg
        className={sizeClasses[size]}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d={iconData.path1} />
        {iconData.path2 && <path strokeLinecap="round" strokeLinejoin="round" d={iconData.path2} />}
      </svg>
      {label && <span className="sr-only">{label}</span>}
    </button>
  );
}

