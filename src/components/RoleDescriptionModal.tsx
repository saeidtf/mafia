import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Role } from '../types/role';
import { Button } from './ui/Button';
import { RoleIcon } from './RoleIcon';

interface RoleDescriptionModalProps {
  role: Role;
  onClose: () => void;
}

export function RoleDescriptionModal({ role, onClose }: RoleDescriptionModalProps) {
  const { t, i18n } = useTranslation();
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4" onClick={onClose}>
      <div 
        className="bg-gradient-to-br from-mafia-card via-mafia-darker to-mafia-card rounded-lg max-w-md w-full p-6 border-2 border-mafia-primary shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-white">{t(`roles.${role.id}.name`, { defaultValue: role.name })}</h2>
            <RoleIcon role={role} size="md" />
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <p className="text-mafia-text leading-relaxed">{t(`roles.${role.id}.description`, { defaultValue: role.description })}</p>
          
          {role.abilities.night && (
            <div className="mt-4 p-3 bg-mafia-darker rounded">
              <p className="text-sm font-semibold text-purple-300 mb-2">{t('components.roleDescriptionModal.nightPower')}:</p>
              <p className="text-sm text-mafia-text">{role.abilities.night.description || t(`abilities.${role.abilities.night.type}`, { defaultValue: role.abilities.night.type })}</p>
            </div>
          )}

          {role.abilities.day && (
            <div className="mt-4 p-3 bg-mafia-darker rounded">
              <p className="text-sm font-semibold text-mafia-accent mb-2">{t('components.roleDescriptionModal.dayPower')}:</p>
              <p className="text-sm text-mafia-text">{role.abilities.day.description || t(`abilities.${role.abilities.day.type}`, { defaultValue: role.abilities.day.type })}</p>
            </div>
          )}

          {role.abilities.passive && role.abilities.passive.length > 0 && (
            <div className="mt-4 p-3 bg-mafia-darker rounded">
              <p className="text-sm font-semibold text-mafia-primary-light mb-2">{t('components.roleDescriptionModal.passivePower')}:</p>
              <ul className="list-disc list-inside text-sm text-mafia-text space-y-1">
                {role.abilities.passive.map((passive, index) => (
                  <li key={index}>{t(`passiveAbilities.${passive}`, { defaultValue: passive })}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Close Button */}
        <Button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white shadow-md"
        >
{t('components.roleDescriptionModal.understood')}
        </Button>
      </div>
    </div>
  );
}

