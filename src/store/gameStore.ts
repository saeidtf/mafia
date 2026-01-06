import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameState, GamePhase, WinCondition, Player, NightAction, GameLog, Vote } from '../types/game';
import { Role } from '../types/role';
import rolesData from '../config/roles.json';

interface GameStore extends GameState {
  // Selection state
  selectedPlayerIds: string[];
  selectedRoleIds: string[];
  revealedRoles: string[]; // Player IDs whose roles have been revealed
  
  // Actions
  setPhase: (phase: GamePhase) => void;
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  togglePlayerSelection: (id: string) => void;
  assignRole: (playerId: string, role: Role) => void;
  setPlayerStatus: (playerId: string, status: Player['status']) => void;
  toggleRoleSelection: (roleId: string) => void;
  distributeRoles: () => void;
  addNightAction: (action: Omit<NightAction, 'id' | 'timestamp'>) => void;
  resolveNightAction: (actionId: string, targetId?: string) => void;
  addVote: (vote: Vote) => void;
  removeVote: (voterId: string) => void;
  clearVotes: () => void;
  addLog: (log: Omit<GameLog, 'id' | 'timestamp'>) => void;
  setWinCondition: (condition: WinCondition) => void;
  nextNight: () => void;
  nextDay: () => void;
  resetGame: () => void;
  clearLogs: () => void;
  setScenario: (scenarioId: string) => void;
  updatePlayer: (playerId: string, updates: Partial<Player>) => void;
  revealRole: (playerId: string) => void;
}

const initialState: GameState & { selectedPlayerIds: string[]; selectedRoleIds: string[]; revealedRoles: string[] } = {
  phase: 'Setup',
  players: [],
  nightActions: [],
  actionHistory: [],
  votes: [],
  currentNight: 0,
  currentDay: 0,
  winCondition: 'None',
  logs: [],
  selectedScenario: undefined,
  selectedPlayerIds: [],
  selectedRoleIds: [],
  revealedRoles: [],
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setPhase: (phase) => {
        set({ phase });
        get().addLog({ phase, message: `Phase changed to ${phase}` });
      },

      addPlayer: (name) => {
        const newPlayer: Player = {
          id: `player-${Date.now()}-${Math.random()}`,
          name,
          role: null,
          status: 'alive',
          votes: 0,
        };
        set((state) => ({
          players: [...state.players, newPlayer],
        }));
        get().addLog({
          phase: get().phase,
          message: `بازیکن ${name} اضافه شد`,
          playerId: newPlayer.id,
        });
      },

      removePlayer: (id) => {
        const player = get().players.find((p) => p.id === id);
        set((state) => ({
          players: state.players.filter((p) => p.id !== id),
          votes: state.votes.filter((v) => v.voterId !== id && v.targetId !== id),
          selectedPlayerIds: state.selectedPlayerIds.filter((pid) => pid !== id),
        }));
        if (player) {
          get().addLog({
            phase: get().phase,
            message: `بازیکن ${player.name} حذف شد`,
            playerId: id,
          });
        }
      },

      togglePlayerSelection: (id) => {
        set((state) => {
          const isSelected = state.selectedPlayerIds.includes(id);
          return {
            selectedPlayerIds: isSelected
              ? state.selectedPlayerIds.filter((pid) => pid !== id)
              : [...state.selectedPlayerIds, id],
          };
        });
      },

      toggleRoleSelection: (roleId) => {
        set((state) => {
          const isSelected = state.selectedRoleIds.includes(roleId);
          return {
            selectedRoleIds: isSelected
              ? state.selectedRoleIds.filter((rid) => rid !== roleId)
              : [...state.selectedRoleIds, roleId],
          };
        });
      },

      distributeRoles: () => {
        const { players, selectedRoleIds, selectedPlayerIds } = get();
        const roles = rolesData as Role[];
        const selectedRoles = roles.filter((r) => selectedRoleIds.includes(r.id));
        const selectedPlayers = players.filter((p) => selectedPlayerIds.includes(p.id));
        
        // Shuffle roles and players
        const shuffledRoles = [...selectedRoles].sort(() => Math.random() - 0.5);
        const shuffledPlayers = [...selectedPlayers].sort(() => Math.random() - 0.5);
        
        // Assign roles to selected players only
        shuffledPlayers.forEach((player, index) => {
          if (index < shuffledRoles.length) {
            get().assignRole(player.id, shuffledRoles[index]);
          }
        });
        
        get().addLog({
          phase: 'Setup',
          message: `نقش‌ها به ${shuffledPlayers.length} بازیکن توزیع شد`,
        });
      },

      assignRole: (playerId, role) => {
        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId ? { ...p, role } : p
          ),
        }));
        const player = get().players.find((p) => p.id === playerId);
        if (player) {
          get().addLog({
            phase: get().phase,
            message: `نقش ${role.name} به ${player.name} اختصاص داده شد`,
            playerId,
          });
        }
      },

      setPlayerStatus: (playerId, status) => {
        const player = get().players.find((p) => p.id === playerId);
        set((state) => ({
          players: state.players.map((p) =>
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

      addNightAction: (action) => {
        const newAction: NightAction = {
          ...action,
          id: `action-${Date.now()}-${Math.random()}`,
          timestamp: Date.now(),
          resolved: false,
        };
        set((state) => ({
          nightActions: [...state.nightActions, newAction],
        }));
      },

      resolveNightAction: (actionId, targetId) => {
        set((state) => {
          const action = state.nightActions.find((a) => a.id === actionId);
          if (!action) return state;

          const resolvedAction: NightAction = {
            ...action,
            resolved: true,
            targetId: targetId || action.targetId,
          };

          return {
            nightActions: state.nightActions.filter((a) => a.id !== actionId),
            actionHistory: [...state.actionHistory, resolvedAction],
          };
        });
      },

      addVote: (vote) => {
        set((state) => {
          const existingVoteIndex = state.votes.findIndex(
            (v) => v.voterId === vote.voterId
          );
          const newVotes = [...state.votes];
          if (existingVoteIndex >= 0) {
            newVotes[existingVoteIndex] = vote;
          } else {
            newVotes.push(vote);
          }
          return { votes: newVotes };
        });
      },

      removeVote: (voterId) => {
        set((state) => ({
          votes: state.votes.filter((v) => v.voterId !== voterId),
        }));
      },

      clearVotes: () => {
        set({ votes: [] });
      },

      addLog: (log) => {
        const newLog: GameLog = {
          ...log,
          id: `log-${Date.now()}-${Math.random()}`,
          timestamp: Date.now(),
        };
        set((state) => ({
          logs: [...state.logs, newLog],
        }));
      },

      setWinCondition: (condition) => {
        set({ winCondition: condition });
        const winLabels: Record<WinCondition, string> = {
          Mafia: 'مافیا',
          Town: 'شهروندان',
          Neutral: 'نقش آزاد',
          None: 'هیچکدام',
        };
        get().addLog({
          phase: get().phase,
          message: `شرط برنده به ${winLabels[condition]} تنظیم شد`,
        });
      },

      nextNight: () => {
        set((state) => ({
          phase: 'Night',
          currentNight: state.currentNight + 1,
          nightActions: [],
          votes: [],
        }));
        get().addLog({
          phase: 'Night',
          message: `شب ${get().currentNight} شروع شد`,
        });
      },

      nextDay: () => {
        set((state) => ({
          phase: 'Day',
          currentDay: state.currentDay + 1,
          votes: [],
        }));
        get().addLog({
          phase: 'Day',
          message: `روز ${get().currentDay} شروع شد`,
        });
      },

      resetGame: () => {
        set({
          ...initialState,
          selectedPlayerIds: [],
          selectedRoleIds: [],
          revealedRoles: [],
        });
      },

      clearLogs: () => {
        set({
          logs: [],
          actionHistory: [],
        });
      },

      setScenario: (scenarioId) => {
        set({ selectedScenario: scenarioId });
      },

      updatePlayer: (playerId, updates) => {
        set((state) => ({
          players: state.players.map((p) =>
            p.id === playerId ? { ...p, ...updates } : p
          ),
        }));
      },

      revealRole: (playerId) => {
        set((state) => {
          if (!state.revealedRoles.includes(playerId)) {
            return {
              revealedRoles: [...state.revealedRoles, playerId],
            };
          }
          return state;
        });
      },
    }),
    {
      name: 'mafia-game-storage',
    }
  )
);

