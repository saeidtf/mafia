import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { useGameActions } from '../hooks/useGameActions';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlayerCard } from '../components/PlayerCard';
import { ActionHistory } from '../components/ActionHistory';
import { PageLayout } from '../components/layout/PageLayout';
import { GradientButton } from '../components/ui/GradientButton';
import { processDayPhase } from '../utils/gameFlow';
import { getAlivePlayers } from '../utils/playerUtils';

export function DayComponent() {
  const { t } = useTranslation();
  const {
    players,
    currentDay,
    votes,
    addVote,
    removeVote,
    clearVotes,
    addLog,
  } = useGameStore();
  const { executePlayer, startNight, checkWin } = useGameActions();

  const alivePlayers = getAlivePlayers(players);
  const { executedPlayer, voteCounts } = processDayPhase(players, votes);

  const handleVote = (voterId: string, targetId: string) => {
    const existingVote = votes.find((v) => v.voterId === voterId);
    if (existingVote) {
      removeVote(voterId);
    }
    addVote({ voterId, targetId });
    const voter = players.find((p) => p.id === voterId);
    const target = players.find((p) => p.id === targetId);
    if (voter && target) {
      addLog({
        phase: 'Day',
        message: `${voter.name} به ${target.name} رای داد`,
        playerId: voterId,
        targetId,
      });
    }
  };

  const handleExecute = () => {
    if (executedPlayer) {
      executePlayer(executedPlayer.id);
    }
  };

  const handleEndDay = () => {
    const winCondition = checkWin();
    if (!winCondition) {
      startNight();
    }
  };

  return (
    <PageLayout
      title={`${t('phases.Day')} ${currentDay} - ${t('pages.day.votingPhase')}`}
      gradient="accent"
      showBackButton
      backTo="/dashboard"
      containerClassName="grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
        <div className="lg:col-span-2 space-y-6">
          <Card title={t('pages.day.alivePlayers')}>
            <div className="space-y-4">
              {alivePlayers.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-mafia-danger text-lg font-semibold mb-4">{t('pages.day.noAlivePlayers')}</p>
                  <p className="text-mafia-muted mb-4">{t('pages.day.gameShouldEnd')}</p>
                  <GradientButton
                    variant="primary"
                    size="md"
                    icon={
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    }
                    onClick={() => {
                      const winCondition = checkWin();
                      if (!winCondition) {
                        startNight();
                      }
                    }}
                    className="mx-auto"
                  >
                    {t('pages.day.checkGameStatus')}
                  </GradientButton>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {alivePlayers.map((player) => {
                  const voteCount = voteCounts.get(player.id) || 0;
                  const isExecuted = executedPlayer?.id === player.id;
                  return (
                    <div key={player.id} className="relative">
                      <PlayerCard player={player} showRole />
                      {voteCount > 0 && (
                        <div className="absolute top-2 left-2 bg-mafia-accent text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-md">
                          {voteCount}
                        </div>
                      )}
                      {isExecuted && (
                        <div className="absolute inset-0 bg-mafia-danger/50 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-lg">{t('pages.day.executed')}</span>
                        </div>
                      )}
                    </div>
                  );
                  })}
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold mb-3">{t('pages.day.voting')}</h3>
                    <div className="space-y-2">
                      {alivePlayers.map((voter) => {
                    const vote = votes.find((v) => v.voterId === voter.id);
                    const target = vote ? players.find((p) => p.id === vote.targetId) : null;
                    return (
                      <div
                        key={voter.id}
                        className="p-3 bg-mafia-darker rounded border border-mafia-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
                      >
                        <span className="font-medium text-sm sm:text-base">{voter.name}</span>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          {target ? (
                            <>
                              <span className="text-mafia-muted">←</span>
                              <span>{target.name}</span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeVote(voter.id)}
                              >
                                {t('common.remove')}
                              </Button>
                            </>
                          ) : (
                            <select
                              onChange={(e) => {
                                if (e.target.value) {
                                  handleVote(voter.id, e.target.value);
                                }
                              }}
                              className="px-3 py-1 bg-mafia-card border border-mafia-border rounded text-mafia-text"
                              defaultValue=""
                            >
                              <option value="">{t('pages.day.selectTarget')}</option>
                              {alivePlayers
                                .filter((p) => p.id !== voter.id)
                                .map((target) => (
                                  <option key={target.id} value={target.id}>
                                    {target.name}
                                  </option>
                                ))}
                            </select>
                          )}
                        </div>
                      </div>
                    );
                      })}
                    </div>
                  </div>
                </>
              )}

              {executedPlayer && (
                <div className="mt-6 p-4 bg-mafia-danger/20 border border-mafia-danger rounded shadow-md">
                  <h3 className="font-semibold mb-2">
                    {executedPlayer.name} {t('pages.day.execute')} ({voteCounts.get(executedPlayer.id)} {t('pages.day.votes')})
                  </h3>
                  <Button variant="danger" onClick={handleExecute}>
                    {t('pages.day.execute')} {executedPlayer.name}
                  </Button>
                </div>
              )}

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Button
                  variant="secondary"
                  onClick={clearVotes}
                  className="text-sm sm:text-base"
                >
                  {t('pages.day.clearAllVotes')}
                </Button>
                <GradientButton
                  variant="primary"
                  size="lg"
                  icon={
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  }
                  onClick={handleEndDay}
                  className="flex-1"
                >
                  {t('pages.day.endDay')}
                </GradientButton>
              </div>
            </div>
          </Card>
        </div>

        <div>
          <ActionHistory />
        </div>
      </PageLayout>
  );
}
