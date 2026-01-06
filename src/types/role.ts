export type RoleCategory = 'Mafia' | 'Town' | 'Neutral' | 'Scenario';

export interface RoleAbility {
  type: string;
  targetRequired: boolean;
  description?: string;
}

export interface RoleAbilities {
  night?: RoleAbility;
  day?: RoleAbility;
  passive?: string[];
}

export interface Role {
  id: string;
  name: string;
  category: RoleCategory;
  description: string;
  priority: number; // Lower = earlier in night
  abilities: RoleAbilities;
  icon?: string;
}

