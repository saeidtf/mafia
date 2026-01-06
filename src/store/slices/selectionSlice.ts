export interface SelectionSlice {
  selectedPlayerIds: string[];
  selectedRoleIds: string[];
  togglePlayerSelection: (id: string) => void;
  toggleRoleSelection: (roleId: string) => void;
}

export const createSelectionSlice = (
  set: (fn: (state: any) => any) => void
): Omit<SelectionSlice, 'selectedPlayerIds' | 'selectedRoleIds'> => ({
  togglePlayerSelection: (id) => {
    set((state: any) => {
      const isSelected = state.selectedPlayerIds.includes(id);
      return {
        selectedPlayerIds: isSelected
          ? state.selectedPlayerIds.filter((pid: string) => pid !== id)
          : [...state.selectedPlayerIds, id],
      };
    });
  },

  toggleRoleSelection: (roleId) => {
    set((state: any) => {
      const isSelected = state.selectedRoleIds.includes(roleId);
      return {
        selectedRoleIds: isSelected
          ? state.selectedRoleIds.filter((rid: string) => rid !== roleId)
          : [...state.selectedRoleIds, roleId],
      };
    });
  },
});

