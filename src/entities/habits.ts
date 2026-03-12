export type Habits = {
  habitId: number; // ID FOR HABIT
  petId: number; // ID FROM :PET
  name: string; // FROM :PET
  category: 'health' | 'fitness' | 'mindfulness' | 'learning' | 'social';
  targetFrequency: number; // amount of times tended two per week
  statBoost: 'happiness' | 'hunger' | 'energy';
};
