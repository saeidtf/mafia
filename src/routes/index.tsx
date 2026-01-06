import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export function IndexComponent() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { players, addPlayer, removePlayer, selectedPlayerIds, togglePlayerSelection, clearLogs } = useGameStore();
  const [playerName, setPlayerName] = useState('');
  const [showClearLogsConfirm, setShowClearLogsConfirm] = useState(false);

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

  return (
    <div className="min-h-screen bg-mafia-dark dark:bg-mafia-dark light:bg-gray-50" dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-gradient-to-r from-mafia-primary-dark via-mafia-primary to-mafia-primary-light rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="w-12"></div>
          <h1 className="text-xl sm:text-2xl font-bold text-white text-center flex-1 px-4">{t('pages.index.title')}</h1>
          <button
            onClick={() => navigate({ to: '/settings' })}
            className="text-white hover:text-mafia-accent transition-colors"
            title={t('pages.settings.title')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 space-y-6 pb-6">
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
                    onClick={() => removePlayer(player.id)}
                    className="w-8 h-8 rounded-full bg-mafia-danger flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                  >
                    ×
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
        <button
          onClick={() => navigate({ to: '/select-roles' })}
          disabled={selectedCount === 0}
          className="w-full bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-5 text-xl font-bold shadow-lg hover:shadow-xl transition-all rounded-xl border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg"
        >
          <div className="flex items-center justify-center gap-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span>{t('pages.index.selectRoles')} ({selectedCount})</span>
          </div>
        </button>

        {/* Clear Logs Button */}
        <div className="mt-4">
          {!showClearLogsConfirm ? (
            <button
              onClick={() => setShowClearLogsConfirm(true)}
              className="w-full bg-gradient-to-r from-mafia-danger/80 to-red-600 hover:from-mafia-danger hover:to-red-700 text-white py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-red-500/30 hover:border-red-400 cursor-pointer font-semibold text-base sm:text-lg flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span>{t('pages.index.clearLogs')}</span>
            </button>
          ) : (
            <div className="bg-mafia-danger/20 border-2 border-mafia-danger rounded-xl p-4 space-y-3">
              <p className="text-white text-center font-semibold">
                {t('pages.index.clearLogsConfirm')}
              </p>
              <p className="text-mafia-muted text-sm text-center">
                {t('pages.index.clearLogsDescription')}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleClearLogs}
                  className="flex-1 bg-gradient-to-r from-mafia-danger to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all font-semibold"
                >
{t('pages.index.clearLogsYes')}
                </button>
                <button
                  onClick={() => setShowClearLogsConfirm(false)}
                  className="flex-1 bg-mafia-darker border border-mafia-border hover:bg-mafia-card text-mafia-text py-3 px-4 rounded-lg transition-all font-semibold"
                >
{t('common.cancel')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
