import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { RoleIcon } from '../components/RoleIcon';
import { PageLayout } from '../components/layout/PageLayout';
import { GradientButton } from '../components/ui/GradientButton';
import rolesData from '../config/roles.json';
import { Role } from '../types/role';
import { RoleDescriptionModal } from '../components/RoleDescriptionModal';

export function SelectRolesComponent() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { players, selectedPlayerIds, selectedRoleIds, toggleRoleSelection, distributeRoles } = useGameStore();
  const [selectedRoleForDescription, setSelectedRoleForDescription] = useState<Role | null>(null);

  const roles = rolesData as Role[];
  const selectedPlayers = players.filter((p) => selectedPlayerIds.includes(p.id));

  const townRoles = roles.filter((r) => r.category === 'Town');
  const mafiaRoles = roles.filter((r) => r.category === 'Mafia');
  const neutralRoles = roles.filter((r) => r.category === 'Neutral');

  const handleDistributeRoles = () => {
    if (selectedRoleIds.length >= selectedPlayers.length) {
      distributeRoles();
      navigate({ to: '/reveal-roles' });
    }
  };

  return (
    <>
      <PageLayout
        title={`${t('pages.selectRoles.playersCount')} : ${selectedPlayers.length} ${t('pages.selectRoles.playersCount')}`}
        gradient="primary"
        showBackButton
        backTo="/"
        containerClassName="space-y-6 pb-32"
      >
        {/* Town Roles */}
        <Card className="bg-mafia-darker">
          <div className="bg-gradient-to-r from-mafia-primary-dark/80 to-mafia-primary/80 rounded-t-lg -m-6 mb-4 p-3 shadow-md">
            <h2 className="text-lg font-semibold text-white text-center">{t('pages.selectRoles.townRoles')}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {townRoles.map((role) => {
              const isSelected = selectedRoleIds.includes(role.id);
              return (
                <div
                  key={role.id}
                  onClick={() => {
                    toggleRoleSelection(role.id);
                    setSelectedRoleForDescription(role);
                  }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-mafia-accent/20 border-mafia-accent shadow-md'
                      : 'bg-mafia-card border-mafia-border hover:border-mafia-primary hover:bg-mafia-card-hover'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <RoleIcon role={role} size="sm" />
                    {isSelected && (
                      <div className="w-5 h-5 bg-mafia-accent rounded border-2 border-mafia-accent flex items-center justify-center shadow-sm">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-center text-mafia-text">{role.name}</p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Mafia Roles */}
        <Card className="bg-mafia-darker">
          <div className="bg-gradient-to-r from-mafia-primary-dark/80 to-mafia-primary/80 rounded-t-lg -m-6 mb-4 p-3 shadow-md">
            <h2 className="text-lg font-semibold text-white text-center">{t('pages.selectRoles.mafiaRoles')}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {mafiaRoles.map((role) => {
              const isSelected = selectedRoleIds.includes(role.id);
              return (
                <div
                  key={role.id}
                  onClick={() => {
                    toggleRoleSelection(role.id);
                    setSelectedRoleForDescription(role);
                  }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-mafia-accent/20 border-mafia-accent shadow-md'
                      : 'bg-mafia-card border-mafia-border hover:border-mafia-primary hover:bg-mafia-card-hover'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <RoleIcon role={role} size="sm" />
                    {isSelected && (
                      <div className="w-5 h-5 bg-mafia-accent rounded border-2 border-mafia-accent flex items-center justify-center shadow-sm">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-center text-mafia-text">{role.name}</p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Neutral Roles */}
        <Card className="bg-mafia-darker">
          <div className="bg-gradient-to-r from-mafia-primary-dark/80 to-mafia-primary/80 rounded-t-lg -m-6 mb-4 p-3 shadow-md">
            <h2 className="text-lg font-semibold text-white text-center">{t('pages.selectRoles.neutralRoles')}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {neutralRoles.map((role) => {
              const isSelected = selectedRoleIds.includes(role.id);
              return (
                <div
                  key={role.id}
                  onClick={() => {
                    toggleRoleSelection(role.id);
                    setSelectedRoleForDescription(role);
                  }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-mafia-accent/20 border-mafia-accent shadow-md'
                      : 'bg-mafia-card border-mafia-border hover:border-mafia-primary hover:bg-mafia-card-hover'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <RoleIcon role={role} size="sm" />
                    {isSelected && (
                      <div className="w-5 h-5 bg-mafia-accent rounded border-2 border-mafia-accent flex items-center justify-center shadow-sm">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-center text-mafia-text">{role.name}</p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Distribute Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-mafia-dark border-t border-mafia-border p-4">
          {selectedRoleIds.length < selectedPlayers.length && (
            <p className="text-center text-mafia-muted text-sm mb-2">
              {t('pages.selectRoles.noRolesSelected')}: {selectedPlayers.length - selectedRoleIds.length}
            </p>
          )}
          <GradientButton
            variant="accent"
            size="lg"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            }
            iconPosition="right"
            onClick={handleDistributeRoles}
            disabled={selectedRoleIds.length < selectedPlayers.length}
            className="w-full text-xl"
          >
            {t('pages.selectRoles.distributeRoles')} ({selectedRoleIds.length}/{selectedPlayers.length})
          </GradientButton>
        </div>
      </PageLayout>

      {/* Role Description Modal */}
      {selectedRoleForDescription && (
        <RoleDescriptionModal
          role={selectedRoleForDescription}
          onClose={() => setSelectedRoleForDescription(null)}
        />
      )}
    </>
  );
}

