import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { PageLayout } from '../components/layout/PageLayout';
import { ConfirmationModal } from '../components/ui/ConfirmationModal';
import { GradientButton } from '../components/ui/GradientButton';

export function IndexComponent() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { players, addPlayer, removePlayer, selectedPlayerIds, togglePlayerSelection, clearLogs } = useGameStore();
  const [playerName, setPlayerName] = useState('');
  const [showClearLogsConfirm, setShowClearLogsConfirm] = useState(false);
  const [playerToDelete, setPlayerToDelete] = useState<string | null>(null);

  const handleAddPlayer = () => {
    if (playerName.trim()) {
      addPlayer(playerName.trim());
      setPlayerName('');
    }
  };

  const selectedCount = selectedPlayerIds.length;

  const handleClearLogs = () => {
    clearLogs();
    setShowClearLogsConfirm(false);
  };

  const handleDeletePlayer = (playerId: string) => {
    setPlayerToDelete(playerId);
  };

  const confirmDeletePlayer = () => {
    if (playerToDelete) {
      removePlayer(playerToDelete);
      setPlayerToDelete(null);
    }
  };

  const cancelDeletePlayer = () => {
    setPlayerToDelete(null);
  };

  const playerToDeleteName = playerToDelete ? players.find(p => p.id === playerToDelete)?.name : '';

  return (
    <>
      <PageLayout
        title={t('pages.index.title')}
        gradient="primary"
        showSettingsButton
        containerClassName="sm:px-6 space-y-6 pb-6"
      >
        {/* Player List */}
        <Card className="bg-mafia-darker">
          <div className="space-y-2">
            {players.map((player) => {
              const isSelected = selectedPlayerIds.includes(player.id);
              return (
                <div
                  key={player.id}
                  className="flex items-center gap-3 p-4 bg-mafia-card hover:bg-mafia-card-hover rounded-lg border border-mafia-border transition-colors"
                >
                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeletePlayer(player.id)}
                    className="w-8 h-8 rounded-full bg-mafia-danger flex items-center justify-center text-white hover:bg-red-600 transition-colors shadow-md"
                    title={t('common.delete')}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>

                  {/* Player Name */}
                  <div className="flex-1">
                    <p className="text-mafia-text font-medium">{player.name}</p>
                  </div>

                  {/* Checkbox */}
                  <button
                    onClick={() => togglePlayerSelection(player.id)}
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-mafia-success border-mafia-success'
                        : 'border-mafia-border-light bg-transparent'
                    }`}
                  >
                    {isSelected && (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                </div>
              );
            })}
            {players.length === 0 && (
              <p className="text-center text-mafia-muted py-8">{t('pages.index.noPlayers')}</p>
            )}
          </div>
        </Card>

        {/* Add Player Input */}
        <Card className="bg-mafia-darker">
          <div className="flex gap-3">
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddPlayer()}
              placeholder={t('pages.index.addPlayerPlaceholder')}
              className="flex-1 px-4 py-3 bg-mafia-dark border border-mafia-border rounded-lg text-mafia-text placeholder-mafia-muted focus:outline-none focus:ring-2 focus:ring-mafia-primary"
            />
            <button
              onClick={handleAddPlayer}
              className="w-12 h-12 bg-mafia-success rounded-lg flex items-center justify-center text-white text-2xl hover:bg-green-500 transition-colors shadow-md"
            >
              +
            </button>
          </div>
        </Card>

        {/* Navigation Button */}
        <GradientButton
          variant="primary"
          size="lg"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          }
          onClick={() => navigate({ to: '/select-roles' })}
          disabled={selectedCount === 0}
          className="w-full text-xl"
        >
          {t('pages.index.selectRoles')} ({selectedCount})
        </GradientButton>

        {/* Clear Logs Button */}
        <div className="mt-4">
          <GradientButton
            variant="primary"
            size="lg"
            icon={
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            }
            onClick={() => setShowClearLogsConfirm(true)}
            className="w-full bg-gradient-to-r from-mafia-danger/80 to-red-600 hover:from-mafia-danger hover:to-red-700 border-red-500/30 hover:border-red-400"
          >
            {t('pages.index.clearLogs')}
          </GradientButton>
        </div>
      </PageLayout>

      <ConfirmationModal
        isOpen={showClearLogsConfirm}
        title={t('pages.index.clearLogsConfirm')}
        message={t('pages.index.clearLogsDescription')}
        confirmText={t('pages.index.clearLogsYes')}
        onConfirm={handleClearLogs}
        onCancel={() => setShowClearLogsConfirm(false)}
        variant="danger"
      />

      <ConfirmationModal
        isOpen={!!playerToDelete}
        title={t('pages.index.deletePlayerConfirm')}
        message={t('pages.index.deletePlayerDescription', { name: playerToDeleteName })}
        confirmText={t('common.delete')}
        cancelText={t('common.cancel')}
        onConfirm={confirmDeletePlayer}
        onCancel={cancelDeletePlayer}
        variant="danger"
      />
    </>
  );
}
