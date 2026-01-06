import { useNavigate } from '@tanstack/react-router';
import { useGameStore } from '../store/gameStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlayerCard } from '../components/PlayerCard';
import { BackButton } from '../components/BackButton';

export function GameOverComponent() {
  const navigate = useNavigate();
  const { players, winCondition, logs, resetGame } = useGameStore();

  const handleNewGame = () => {
    resetGame();
    navigate({ to: '/' });
  };

  const winConditionLabels = {
    Mafia: 'مافیا',
    Town: 'شهروندان',
    Neutral: 'نقش آزاد',
    None: 'هیچکدام',
  };

  const winConditionColors = {
    Mafia: 'text-purple-400',
    Town: 'text-mafia-primary-light',
    Neutral: 'text-mafia-accent',
    None: 'text-gray-400',
  };

  return (
    <div className="min-h-screen bg-mafia-dark" dir="rtl">
      <div className="bg-gradient-to-r from-purple-900 via-mafia-primary-dark to-indigo-900 rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <BackButton to="/dashboard" />
          <h1 className="text-base sm:text-xl lg:text-2xl font-bold text-white text-center flex-1 px-2">پایان بازی</h1>
          <div className="w-16 sm:w-20"></div>
        </div>
      </div>

      <div className="space-y-6 container mx-auto px-4">
        <Card>
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">بازی تمام شد</h1>
            <div className={`text-3xl font-semibold ${winConditionColors[winCondition]}`}>
              {winConditionLabels[winCondition]} برنده شد!
            </div>
          </div>
        </Card>

        <Card title="وضعیت نهایی بازیکنان">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {players.map((player) => (
              <PlayerCard key={player.id} player={player} showRole />
            ))}
          </div>
        </Card>

        <Card title="خلاصه بازی">
          <div className="space-y-2">
            <p className="text-mafia-text">
              <strong>تعداد کل بازیکنان:</strong> {players.length}
            </p>
            <p className="text-mafia-text">
              <strong>زنده:</strong>{' '}
              {players.filter((p) => p.status === 'alive').length}
            </p>
            <p className="text-mafia-text">
              <strong>مرده:</strong>{' '}
              {players.filter((p) => p.status === 'dead').length}
            </p>
            <p className="text-mafia-text">
              <strong>تعداد کل رویدادها:</strong> {logs.length}
            </p>
          </div>
        </Card>

        <div className="flex justify-center">
          <Button onClick={handleNewGame} size="lg">
            شروع بازی جدید
          </Button>
        </div>
      </div>
    </div>
  );
}
