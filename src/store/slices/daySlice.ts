import { Vote } from '../../types/game';

export interface DaySlice {
  votes: Vote[];
  addVote: (vote: Vote) => void;
  removeVote: (voterId: string) => void;
  clearVotes: () => void;
}

export const createDaySlice = (
  set: (fn: (state: any) => any) => void
): Omit<DaySlice, 'votes'> => ({
  addVote: (vote) => {
    set((state: any) => {
      const existingVoteIndex = state.votes.findIndex(
        (v: Vote) => v.voterId === vote.voterId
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
    set((state: any) => ({
      votes: state.votes.filter((v: Vote) => v.voterId !== voterId),
    }));
  },

  clearVotes: () => {
    set((state: any) => ({ ...state, votes: [] }));
  },
});

