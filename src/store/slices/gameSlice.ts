import { WinCondition, NightAction } from '../../types/game';
import { Role } from '../../types/role';
import { Player } from '../../types/player';
import rolesData from '../../config/roles.json';

export interface GameSlice {
  winCondition: WinCondition;
  selectedScenario?: string;
  revealedRoles: string[];
  setWinCondition: (condition: WinCondition) => void;
  setScenario: (scenarioId: string) => void;
  distributeRoles: () => void;
  revealRole: (playerId: string) => void;
  resetGame: () => void;
}

const initialState = {
  phase: 'Setup' as const,
  players: [],
  nightActions: [] as NightAction[],
  actionHistory: [] as NightAction[],
  votes: [],
  currentNight: 0,
  currentDay: 0,
  winCondition: 'None' as WinCondition,
  logs: [],
  selectedScenario: undefined,
  selectedPlayerIds: [] as string[],
  selectedRoleIds: [] as string[],
  revealedRoles: [] as string[],
};

export const createGameSlice = (
  set: (fn: (state: any) => any) => void,
  get: () => any
): Omit<GameSlice, 'winCondition' | 'selectedScenario' | 'revealedRoles'> => ({
  setWinCondition: (condition) => {
    set((state: any) => ({ ...state, winCondition: condition }));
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

  setScenario: (scenarioId) => {
    set((state: any) => ({ ...state, selectedScenario: scenarioId }));
  },

  distributeRoles: () => {
    const { players, selectedRoleIds, selectedPlayerIds } = get();
    const roles = rolesData as Role[];
    const selectedRoles = roles.filter((r) => selectedRoleIds.includes(r.id));
    const selectedPlayers = players.filter((p: Player) => selectedPlayerIds.includes(p.id));
    
    // Shuffle roles and players
    const shuffledRoles = [...selectedRoles].sort(() => Math.random() - 0.5);
    const shuffledPlayers = [...selectedPlayers].sort(() => Math.random() - 0.5);
    
    // Assign roles to selected players only
    shuffledPlayers.forEach((player: Player, index: number) => {
      if (index < shuffledRoles.length) {
        get().assignRole(player.id, shuffledRoles[index]);
      }
    });
    
    get().addLog({
      phase: 'Setup',
      message: `نقش‌ها به ${shuffledPlayers.length} بازیکن توزیع شد`,
    });
  },

  revealRole: (playerId) => {
    set((state: any) => {
      if (!state.revealedRoles.includes(playerId)) {
        return {
          revealedRoles: [...state.revealedRoles, playerId],
        };
      }
      return state;
    });
  },

  resetGame: () => {
    set(() => ({
      ...initialState,
      selectedPlayerIds: [],
      selectedRoleIds: [],
      revealedRoles: [],
    }));
  },
});

