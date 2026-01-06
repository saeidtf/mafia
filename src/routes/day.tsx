import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGameStore } from '../store/gameStore';
import { useGameActions } from '../hooks/useGameActions';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlayerCard } from '../components/PlayerCard';
import { ActionHistory } from '../components/ActionHistory';
import { BackButton } from '../components/BackButton';
import { processDayPhase } from '../utils/gameFlow';

export function DayComponent() {
  const navigate = useNavigate();
  const {
    players,
    currentDay,
    votes,
    addVote,
    removeVote,
    clearVotes,
    setPlayerStatus,
    addLog,
  } = useGameStore();
  const { executePlayer, startNight, checkWin } = useGameActions();

  const alivePlayers = players.filter((p) => p.status === 'alive');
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
    <div className="min-h-screen bg-mafia-dark" dir="rtl">
      <div className="bg-gradient-to-r from-yellow-700 via-mafia-accent-dark to-mafia-accent rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <BackButton to="/dashboard" />
          <h1 className="text-base sm:text-xl lg:text-2xl font-bold text-white text-center flex-1 px-2">روز {currentDay} - فاز رای‌گیری</h1>
          <div className="w-16 sm:w-20"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 container mx-auto px-4">
        <div className="lg:col-span-2 space-y-6">
          <Card title="بازیکنان زنده">
            <div className="space-y-4">
              {alivePlayers.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-mafia-danger text-lg font-semibold mb-4">هیچ بازیکن زنده‌ای وجود ندارد</p>
                  <p className="text-mafia-muted mb-4">بازی باید تمام شود</p>
                  <button
                    onClick={() => {
                      const winCondition = checkWin();
                      if (!winCondition) {
                        startNight();
                      }
                    }}
                    className="bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer font-semibold text-base flex items-center justify-center gap-3 mx-auto"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>بررسی وضعیت بازی</span>
                  </button>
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
                          <span className="text-white font-bold text-lg">اعدام شد</span>
                        </div>
                      )}
                    </div>
                  );
                  })}
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold mb-3">رای‌گیری</h3>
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
                                حذف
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
                              <option value="">انتخاب هدف...</option>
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
                    {executedPlayer.name} اعدام خواهد شد ({voteCounts.get(executedPlayer.id)} رای)
                  </h3>
                  <Button variant="danger" onClick={handleExecute}>
                    اعدام {executedPlayer.name}
                  </Button>
                </div>
              )}

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={clearVotes}
                  className="px-4 py-2 bg-mafia-darker border border-mafia-border rounded-lg text-mafia-text hover:bg-mafia-card-hover transition-colors text-sm sm:text-base"
                >
                  پاک کردن همه رای‌ها
                </button>
                <button
                  onClick={handleEndDay}
                  className="flex-1 bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer font-semibold text-base sm:text-lg flex items-center justify-center gap-3"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>پایان روز ← شروع شب</span>
                </button>
              </div>
            </div>
          </Card>
        </div>

        <div>
          <ActionHistory />
        </div>
      </div>
    </div>
  );
}
