import { GameLog } from '../../types/game';

export interface LogSlice {
  logs: GameLog[];
  addLog: (log: Omit<GameLog, 'id' | 'timestamp'>) => void;
  clearLogs: () => void;
}

export const createLogSlice = (
  set: (fn: (state: any) => any) => void
): Omit<LogSlice, 'logs'> => ({
  addLog: (log) => {
    const newLog: GameLog = {
      ...log,
      id: `log-${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
    };
    set((state: any) => ({
      logs: [...state.logs, newLog],
    }));
  },

  clearLogs: () => {
    set((state: any) => ({
      ...state,
      logs: [],
      actionHistory: [],
    }));
  },
});

