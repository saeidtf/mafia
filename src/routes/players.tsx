import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlayerCard } from '../components/PlayerCard';
import { RoleIcon } from '../components/RoleIcon';
import { PageLayout } from '../components/layout/PageLayout';
import rolesData from '../config/roles.json';
import { Role } from '../types/role';
import { Player } from '../types/player';

export function PlayersComponent() {
  const { t } = useTranslation();
  const { players, setPlayerStatus, assignRole } = useGameStore();
  const [editingPlayer, setEditingPlayer] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const roles = rolesData as Role[];

  const handleStatusChange = (playerId: string, status: Player['status']) => {
    setPlayerStatus(playerId, status);
  };

  const handleRoleChange = (playerId: string) => {
    if (selectedRole) {
      const role = roles.find((r) => r.id === selectedRole);
      if (role) {
        assignRole(playerId, role);
        setEditingPlayer(null);
        setSelectedRole(null);
      }
    }
  };

  const statusLabels: Record<Player['status'], string> = {
    alive: t('pages.players.statusAlive'),
    dead: t('pages.players.statusDead'),
    protected: t('pages.players.statusProtected'),
    blocked: t('pages.players.statusBlocked'),
    silenced: t('pages.players.statusSilenced'),
  };

  return (
    <PageLayout
      title={t('pages.players.title')}
      gradient="primary"
      showBackButton
      backTo="/dashboard"
      containerClassName="space-y-6"
    >
        <Card title={t('pages.players.playerList')}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {players.map((player) => (
              <div key={player.id} className="space-y-2">
                <PlayerCard player={player} showRole />
                <div className="flex flex-wrap gap-2">
                  <select
                    value={player.status}
                    onChange={(e) =>
                      handleStatusChange(player.id, e.target.value as Player['status'])
                    }
                    className="flex-1 px-2 py-1 bg-mafia-darker border border-mafia-border rounded text-sm text-mafia-text"
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      setEditingPlayer(editingPlayer === player.id ? null : player.id)
                    }
                  >
                    {editingPlayer === player.id ? t('common.cancel') : t('pages.players.editRole')}
                  </Button>
                </div>

                {editingPlayer === player.id && (
                  <div className="mt-2 p-3 bg-mafia-darker rounded border border-mafia-border">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-32 overflow-y-auto mb-2">
                      {roles.map((role) => (
                        <div
                          key={role.id}
                          onClick={() => setSelectedRole(role.id)}
                          className={`p-2 rounded border cursor-pointer transition-colors ${
                            selectedRole === role.id
                              ? 'border-blue-500 bg-blue-500/20'
                              : 'border-mafia-border hover:border-mafia-muted'
                          }`}
                        >
                          <RoleIcon role={role} size="sm" className="mx-auto mb-1" />
                          <p className="text-xs text-center">{role.name}</p>
                        </div>
                      ))}
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleRoleChange(player.id)}
                      disabled={!selectedRole}
                      className="w-full"
                    >
                      {t('pages.players.assignRole')}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
          {players.length === 0 && (
            <p className="text-center text-mafia-muted py-8">
              {t('pages.players.noPlayers')}
            </p>
          )}
        </Card>
      </PageLayout>
  );
}
