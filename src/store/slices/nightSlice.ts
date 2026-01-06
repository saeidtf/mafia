import { NightAction } from '../../types/game';

export interface NightSlice {
  nightActions: NightAction[];
  actionHistory: NightAction[];
  addNightAction: (action: Omit<NightAction, 'id' | 'timestamp'>) => void;
  resolveNightAction: (actionId: string, targetId?: string) => void;
}

export const createNightSlice = (
  set: (fn: (state: any) => any) => void
): Omit<NightSlice, 'nightActions' | 'actionHistory'> => ({
  addNightAction: (action) => {
    const newAction: NightAction = {
      ...action,
      id: `action-${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
      resolved: false,
    };
    set((state: any) => ({
      nightActions: [...state.nightActions, newAction],
    }));
  },

  resolveNightAction: (actionId, targetId) => {
    set((state: any) => {
      const action = state.nightActions.find((a: NightAction) => a.id === actionId);
      if (!action) return state;

      const resolvedAction: NightAction = {
        ...action,
        resolved: true,
        targetId: targetId || action.targetId,
      };

      return {
        nightActions: state.nightActions.filter((a: NightAction) => a.id !== actionId),
        actionHistory: [...state.actionHistory, resolvedAction],
      };
    });
  },
});

