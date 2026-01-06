export interface RoleSelection {
  count: number;
  vigilanteBullets?: number;
  doctorProtections?: number;
}

export interface SelectionSlice {
  selectedPlayerIds: string[];
  selectedRoles: Record<string, RoleSelection>; // roleId -> { count, vigilanteBullets?, doctorProtections? }
  togglePlayerSelection: (id: string) => void;
  setRoleCount: (roleId: string, count: number) => void;
  setRoleConfig: (roleId: string, config: Partial<RoleSelection>) => void;
  removeRole: (roleId: string) => void;
}

export const createSelectionSlice = (
  set: (fn: (state: any) => any) => void
): Omit<SelectionSlice, 'selectedPlayerIds' | 'selectedRoles'> => ({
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

  setRoleCount: (roleId, count) => {
    set((state: any) => {
      const currentSelection = state.selectedRoles?.[roleId] || { count: 0 };
      if (count <= 0) {
        const { [roleId]: removed, ...rest } = state.selectedRoles || {};
        return { selectedRoles: rest };
      }
      return {
        selectedRoles: {
          ...(state.selectedRoles || {}),
          [roleId]: {
            ...currentSelection,
            count,
          },
        },
      };
    });
  },

  setRoleConfig: (roleId, config) => {
    set((state: any) => {
      const currentSelection = state.selectedRoles?.[roleId] || { count: 0 };
      return {
        selectedRoles: {
          ...(state.selectedRoles || {}),
          [roleId]: {
            ...currentSelection,
            ...config,
          },
        },
      };
    });
  },

  removeRole: (roleId) => {
    set((state: any) => {
      const { [roleId]: removed, ...rest } = state.selectedRoles || {};
      return { selectedRoles: rest };
    });
  },
});
