import { Player } from '../../types/player';
import { Role } from '../../types/role';

export interface PlayerSlice {
  players: Player[];
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  updatePlayer: (playerId: string, updates: Partial<Player>) => void;
  setPlayerStatus: (playerId: string, status: Player['status']) => void;
  assignRole: (playerId: string, role: Role) => void;
}

export const createPlayerSlice = (
  set: (fn: (state: any) => any) => void,
  get: () => any
): Omit<PlayerSlice, 'players'> => ({
  addPlayer: (name) => {
    const newPlayer: Player = {
      id: `player-${Date.now()}-${Math.random()}`,
      name,
      role: null,
      status: 'alive',
      votes: 0,
    };
    set((state: any) => ({
      players: [...state.players, newPlayer],
    }));
    get().addLog({
      phase: get().phase,
      message: `بازیکن ${name} اضافه شد`,
      playerId: newPlayer.id,
    });
  },

  removePlayer: (id) => {
    const player = get().players.find((p: Player) => p.id === id);
    set((state: any) => ({
      players: state.players.filter((p: Player) => p.id !== id),
      votes: state.votes.filter((v: any) => v.voterId !== id && v.targetId !== id),
      selectedPlayerIds: state.selectedPlayerIds.filter((pid: string) => pid !== id),
    }));
    if (player) {
      get().addLog({
        phase: get().phase,
        message: `بازیکن ${player.name} حذف شد`,
        playerId: id,
      });
    }
  },

  updatePlayer: (playerId, updates) => {
    set((state: any) => ({
      players: state.players.map((p: Player) =>
        p.id === playerId ? { ...p, ...updates } : p
      ),
    }));
  },

  setPlayerStatus: (playerId, status) => {
    const player = get().players.find((p: Player) => p.id === playerId);
    set((state: any) => ({
      players: state.players.map((p: Player) =>
        p.id === playerId ? { ...p, status } : p
      ),
    }));
    if (player) {
      const statusLabels: Record<Player['status'], string> = {
        alive: 'زنده',
        dead: 'مرده',
        protected: 'محافظت شده',
        blocked: 'مسدود شده',
        silenced: 'ساکت شده',
      };
      get().addLog({
        phase: get().phase,
        message: `وضعیت ${player.name} به ${statusLabels[status]} تغییر کرد`,
        playerId,
      });
    }
  },

  assignRole: (playerId, role) => {
    set((state: any) => ({
      players: state.players.map((p: Player) =>
        p.id === playerId ? { ...p, role } : p
      ),
    }));
    const player = get().players.find((p: Player) => p.id === playerId);
    if (player) {
      get().addLog({
        phase: get().phase,
        message: `نقش ${role.name} به ${player.name} اختصاص داده شد`,
        playerId,
      });
    }
  },
});

