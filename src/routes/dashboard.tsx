import { useNavigate } from '@tanstack/react-router';
import { useGameStore } from '../store/gameStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { RoleIcon } from '../components/RoleIcon';
import { BackButton } from '../components/BackButton';

export function DashboardComponent() {
  const navigate = useNavigate();
  const { players, setPlayerStatus } = useGameStore();

  const alivePlayers = players.filter((p) => p.status === 'alive');
  const deadPlayers = players.filter((p) => p.status === 'dead');
  
  const townCount = alivePlayers.filter((p) => p.role?.category === 'Town').length;
  const mafiaCount = alivePlayers.filter((p) => p.role?.category === 'Mafia').length;
  const neutralCount = alivePlayers.filter((p) => p.role?.category === 'Neutral').length;

  const togglePlayerStatus = (playerId: string) => {
    const player = players.find((p) => p.id === playerId);
    if (player) {
      setPlayerStatus(playerId, player.status === 'alive' ? 'dead' : 'alive');
    }
  };

  return (
    <div className="min-h-screen bg-mafia-dark" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-mafia-primary-dark via-mafia-primary to-mafia-primary-light rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-3">
            <BackButton to="/select-roles" label="بازگشت" className="text-sm sm:text-base" />
            <div className="flex-1"></div>
          </div>
          <div className="hidden sm:flex items-center justify-between text-white text-sm">
            <span>زنده</span>
            <span>نام بازیکن</span>
            <span>نقش</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 space-y-6 pb-32">
        {/* Player List */}
        <Card className="bg-mafia-darker">
          <div className="space-y-2">
            {players.map((player) => {
              const isAlive = player.status === 'alive';
              return (
                <div
                  key={player.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                    isAlive
                      ? 'bg-mafia-success/10 border-mafia-success/30 hover:bg-mafia-success/15'
                      : 'bg-mafia-danger/10 border-mafia-danger/30 opacity-60'
                  }`}
                >
                  {/* Status Checkbox */}
                  <button
                    onClick={() => togglePlayerStatus(player.id)}
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                      isAlive
                        ? 'bg-mafia-success border-mafia-success'
                        : 'bg-mafia-danger border-mafia-danger'
                    }`}
                  >
                    {isAlive && (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>

                  {/* Player Name */}
                  <div className="flex-1 text-center px-2">
                    <p className={`font-medium text-sm sm:text-base ${isAlive ? 'text-white' : 'text-gray-400'}`}>
                      {player.name}
                    </p>
                  </div>

                  {/* Role Icon */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {player.role ? (
                      <>
                        <RoleIcon role={player.role} size="sm" />
                        <span className={`text-sm hidden sm:inline ${isAlive ? 'text-mafia-success' : 'text-mafia-danger'}`}>
                          ←
                        </span>
                      </>
                    ) : (
                      <span className="text-gray-500 text-sm">-</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Card className="bg-mafia-darker text-center py-4">
            <p className="text-white font-semibold">شهروندان : {townCount}</p>
          </Card>
          <Card className="bg-mafia-darker text-center py-4">
            <p className="text-white font-semibold">مافيا : {mafiaCount}</p>
          </Card>
          <Card className="bg-mafia-darker text-center py-4">
            <p className="text-white font-semibold">نقش آزاد : {neutralCount}</p>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => navigate({ to: '/night' })}
            className="bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-purple-500/30 hover:border-purple-400 cursor-pointer font-semibold text-lg"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl">🌙</span>
              <span>ثبت وقایع شب</span>
            </div>
          </button>
          <button
            onClick={() => navigate({ to: '/players' })}
            className="bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-purple-500/30 hover:border-purple-400 cursor-pointer font-semibold text-lg"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl">👤</span>
              <span>نمایش نقش ها</span>
            </div>
          </button>
          <button
            onClick={() => navigate({ to: '/day' })}
            className="bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer font-semibold text-lg"
          >
            <div className="flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>رای گیری</span>
            </div>
          </button>
          <button
            onClick={() => navigate({ to: '/logs' })}
            className="bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer font-semibold text-lg"
          >
            <div className="flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>تایمر</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

