import { useTranslation } from 'react-i18next';
import { Role } from '../types/role';
import { RoleIcon } from './RoleIcon';
import { RoleSelection } from '../store/slices/selectionSlice';
import { Button } from './ui/Button';

interface RoleSelectorProps {
  role: Role;
  selection: RoleSelection | undefined;
  onCountChange: (count: number) => void;
  onConfigChange: (config: Partial<RoleSelection>) => void;
  onDescriptionClick: () => void;
}

export function RoleSelector({
  role,
  selection,
  onCountChange,
  onConfigChange,
  onDescriptionClick,
}: RoleSelectorProps) {
  const { t } = useTranslation();
  const count = selection?.count || 0;
  const isVigilante = role.id === 'vigilante';
  const isDoctor = role.id === 'doctor';

  const handleIncrement = () => {
    onCountChange(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      onCountChange(count - 1);
    }
  };

  return (
    <div
      className={`p-3 rounded-lg border transition-all ${
        count > 0
          ? 'bg-mafia-accent/20 border-mafia-accent shadow-md'
          : 'bg-mafia-card border-mafia-border hover:border-mafia-primary hover:bg-mafia-card-hover'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <RoleIcon role={role} size="sm" />
          <p className="text-xs text-mafia-text font-medium">{t(`roles.${role.id}.name`, { defaultValue: role.name })}</p>
        </div>
        <button
          onClick={onDescriptionClick}
          className="text-mafia-muted hover:text-mafia-primary transition-colors"
          title={t('common.info')}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </div>

      {/* Count Selector */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <Button
          size="sm"
          variant="ghost"
          onClick={handleDecrement}
          disabled={count === 0}
          className="w-8 h-8 p-0"
        >
          −
        </Button>
        <div className="flex-1 text-center">
          <span className="text-lg font-bold text-mafia-text">{count}</span>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleIncrement}
          className="w-8 h-8 p-0"
        >
          +
        </Button>
      </div>

      {/* Special Config for Vigilante and Doctor */}
      {count > 0 && (isVigilante || isDoctor) && (
        <div className="mt-2 p-2 bg-mafia-darker rounded border border-mafia-border">
          {isVigilante && (
            <div className="mb-2">
              <label className="text-xs text-mafia-muted mb-1 block">
                {t('pages.selectRoles.vigilanteBullets')}
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={selection?.vigilanteBullets || 3}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 3;
                  onConfigChange({ vigilanteBullets: value });
                }}
                className="w-full px-2 py-1 bg-mafia-dark border border-mafia-border rounded text-mafia-text text-sm"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
          {isDoctor && (
            <div>
              <label className="text-xs text-mafia-muted mb-1 block">
                {t('pages.selectRoles.doctorProtections')}
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={selection?.doctorProtections || 3}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 3;
                  onConfigChange({ doctorProtections: value });
                }}
                className="w-full px-2 py-1 bg-mafia-dark border border-mafia-border rounded text-mafia-text text-sm"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

