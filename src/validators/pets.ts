import { z } from 'zod';

export const CreatePetSchema = z.object({
  name: z.string().min(1, 'Name is required').max(20, 'Name must be 20 characters or less'),
  species: z.enum(['cat', 'dragon', 'blob', 'plant', 'rock']).default('dragon'),
});

export type CreatePetBody = z.infer<typeof CreatePetSchema>;

export const GetPetsQuery = z.object({
  minHappiness: z.string().transform(Number).optional(),
  givenSpecies: z.string().optional(),
});

export type GetPetsQuery = z.infer<typeof GetPetsQuery>;

export const GetPetId = z.object({
  petId: z.string().transform(Number),
});

export type GetPetId = z.infer<typeof GetPetId>;
