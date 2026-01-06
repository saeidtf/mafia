import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { PageLayout } from '../components/layout/PageLayout';
import { GradientButton } from '../components/ui/GradientButton';
import { RoleSelector } from '../components/RoleSelector';
import rolesData from '../config/roles.json';
import { Role } from '../types/role';
import { RoleDescriptionModal } from '../components/RoleDescriptionModal';

export function SelectRolesComponent() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { players, selectedPlayerIds, selectedRoles, setRoleCount, setRoleConfig, distributeRoles } = useGameStore();
  const [selectedRoleForDescription, setSelectedRoleForDescription] = useState<Role | null>(null);

  const roles = rolesData as Role[];
  const selectedPlayers = players.filter((p) => selectedPlayerIds.includes(p.id));

  const townRoles = roles.filter((r) => r.category === 'Town');
  const mafiaRoles = roles.filter((r) => r.category === 'Mafia');
  const neutralRoles = roles.filter((r) => r.category === 'Neutral');

  // Calculate total selected roles count
  const totalSelectedRoles = Object.values(selectedRoles || {}).reduce(
    (sum, selection) => sum + (selection.count || 0),
    0
  );

  const handleDistributeRoles = () => {
    if (totalSelectedRoles >= selectedPlayers.length) {
      distributeRoles();
      navigate({ to: '/reveal-roles' });
    }
  };

  return (
    <>
      <PageLayout
        title={`${t('pages.selectRoles.title')} : ${selectedPlayers.length} ${t('pages.selectRoles.playersCount')}`}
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
              const selection = selectedRoles?.[role.id];
              return (
                <RoleSelector
                  key={role.id}
                  role={role}
                  selection={selection}
                  onCountChange={(count) => setRoleCount(role.id, count)}
                  onConfigChange={(config) => setRoleConfig(role.id, config)}
                  onDescriptionClick={() => setSelectedRoleForDescription(role)}
                />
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
              const selection = selectedRoles?.[role.id];
              return (
                <RoleSelector
                  key={role.id}
                  role={role}
                  selection={selection}
                  onCountChange={(count) => setRoleCount(role.id, count)}
                  onConfigChange={(config) => setRoleConfig(role.id, config)}
                  onDescriptionClick={() => setSelectedRoleForDescription(role)}
                />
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
              const selection = selectedRoles?.[role.id];
              return (
                <RoleSelector
                  key={role.id}
                  role={role}
                  selection={selection}
                  onCountChange={(count) => setRoleCount(role.id, count)}
                  onConfigChange={(config) => setRoleConfig(role.id, config)}
                  onDescriptionClick={() => setSelectedRoleForDescription(role)}
                />
              );
            })}
          </div>
        </Card>

        {/* Distribute Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-mafia-dark border-t border-mafia-border p-4">
          {totalSelectedRoles < selectedPlayers.length && (
            <p className="text-center text-mafia-muted text-sm mb-2">
              {t('pages.selectRoles.noRolesSelected')}: {selectedPlayers.length - totalSelectedRoles}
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
            disabled={totalSelectedRoles < selectedPlayers.length}
            className="w-full text-xl"
          >
            {t('pages.selectRoles.distributeRoles')} ({totalSelectedRoles}/{selectedPlayers.length})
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
