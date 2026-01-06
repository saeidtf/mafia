import { GamePhase } from '../../types/game';

export interface PhaseSlice {
  phase: GamePhase;
  currentNight: number;
  currentDay: number;
  setPhase: (phase: GamePhase) => void;
  nextNight: () => void;
  nextDay: () => void;
}

export const createPhaseSlice = (
  set: (fn: (state: any) => any) => void,
  get: () => any
): Omit<PhaseSlice, 'phase' | 'currentNight' | 'currentDay'> => ({
  setPhase: (phase) => {
    set((state: any) => ({ ...state, phase }));
    get().addLog({ phase, message: `Phase changed to ${phase}` });
  },

  nextNight: () => {
    set((state: any) => ({
      phase: 'Night' as GamePhase,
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
    set((state: any) => ({
      phase: 'Day' as GamePhase,
      currentDay: state.currentDay + 1,
      votes: [],
    }));
    get().addLog({
      phase: 'Day',
      message: `روز ${get().currentDay} شروع شد`,
    });
  },
});

