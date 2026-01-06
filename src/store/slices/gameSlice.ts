import { WinCondition, NightAction } from '../../types/game';
import { Role } from '../../types/role';
import { Player } from '../../types/player';
import { RoleSelection } from './selectionSlice';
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
  selectedRoles: {} as Record<string, RoleSelection>,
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
    const { players, selectedRoles, selectedPlayerIds } = get();
    const roles = rolesData as Role[];
    const selectedPlayers = players.filter((p: Player) => selectedPlayerIds.includes(p.id));
    
    // Create array of roles with their counts
    const rolesToDistribute: Array<{ role: Role; config: { vigilanteBullets?: number; doctorProtections?: number } }> = [];
    Object.entries(selectedRoles || {}).forEach(([roleId, selection]) => {
      const role = roles.find((r) => r.id === roleId);
      const roleSelection = selection as RoleSelection;
      if (role && roleSelection.count > 0) {
        for (let i = 0; i < roleSelection.count; i++) {
          rolesToDistribute.push({
            role,
            config: {
              vigilanteBullets: roleSelection.vigilanteBullets,
              doctorProtections: roleSelection.doctorProtections,
            },
          });
        }
      }
    });
    
    // Shuffle roles and players
    const shuffledRoles = [...rolesToDistribute].sort(() => Math.random() - 0.5);
    const shuffledPlayers = [...selectedPlayers].sort(() => Math.random() - 0.5);
    
    // Assign roles to selected players
    shuffledPlayers.forEach((player: Player, index: number) => {
      if (index < shuffledRoles.length) {
        const { role, config } = shuffledRoles[index];
        get().assignRole(player.id, role);
        
        // Set special role resources
        if (role.id === 'vigilante' && config.vigilanteBullets !== undefined) {
          get().updatePlayer(player.id, { vigilanteBullets: config.vigilanteBullets });
        }
        if (role.id === 'doctor' && config.doctorProtections !== undefined) {
          get().updatePlayer(player.id, { doctorProtections: config.doctorProtections });
        }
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
      selectedRoles: {},
      revealedRoles: [],
    }));
  },
});
