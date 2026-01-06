import { Player } from '../types/player';
import { RoleIcon } from './RoleIcon';
import { Button } from './ui/Button';

interface PlayerCardProps {
  player: Player;
  onSelect?: () => void;
  selected?: boolean;
  showRole?: boolean;
  className?: string;
}

export function PlayerCard({
  player,
  onSelect,
  selected = false,
  showRole = false,
  className = '',
}: PlayerCardProps) {
  const statusColors = {
    alive: 'border-mafia-success',
    dead: 'border-mafia-danger opacity-60',
    protected: 'border-mafia-primary',
    blocked: 'border-mafia-accent',
    silenced: 'border-purple-500',
  };

  return (
    <div
      className={`bg-mafia-card border-2 rounded-lg p-4 transition-all hover:bg-mafia-card-hover ${
        selected ? 'ring-2 ring-mafia-primary shadow-lg' : ''
      } ${statusColors[player.status]} ${className}`}
      onClick={onSelect}
    >
      <div className="flex items-center gap-3">
        {player.role && <RoleIcon role={player.role} size="sm" />}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-mafia-text">{player.name}</h4>
            <span className="text-xs px-2 py-0.5 rounded bg-mafia-darker text-mafia-muted">
              {player.status}
            </span>
          </div>
          {showRole && player.role && (
            <p className="text-sm text-mafia-muted mt-1">{player.role.name}</p>
          )}
          {player.votes > 0 && (
            <p className="text-sm text-mafia-accent mt-1">
              رای: {player.votes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

