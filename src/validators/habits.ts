import { z } from 'zod';

// Only inputs
export const CreateHabitsSchema = z.object({
  petId: z.string().transform(Number), //get petId then get name form ID
  category: z.enum(['health', 'fitness', 'mindfulness', 'learning', 'social']).default('social'),
});

export type CreatePetBody = z.infer<typeof CreateHabitsSchema>;
