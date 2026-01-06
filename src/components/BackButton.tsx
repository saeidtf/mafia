import { useNavigate } from '@tanstack/react-router';

interface BackButtonProps {
  to?: string;
  label?: string;
  className?: string;
}

export function BackButton({ to, label = 'بازگشت', className = '' }: BackButtonProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (to) {
      navigate({ to: to });
    } else {
      window.history.back();
    }
  };

  return (
    <button
      onClick={handleBack}
      className={`flex items-center gap-2 px-4 py-2 bg-mafia-card hover:bg-mafia-card-hover border border-mafia-border rounded-lg text-mafia-text transition-all hover:border-mafia-primary shadow-sm ${className}`}
      dir="rtl"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
      <span>{label}</span>
    </button>
  );
}

