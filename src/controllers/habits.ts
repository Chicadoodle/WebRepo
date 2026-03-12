import { Request, Response } from 'express';
import { Habits } from '../entities/habits.js';
import { habitIdCounter, petHabit } from '../models/habits.js';
import { CreateHabitsSchema } from '../validators/habits.js';
import { getPetById } from './controllers/pet.js';

// WIP
// NOTE FOR FIXNG LATER. erm finish validator first pls
export function CreateHabits(req: Request, res: Response): void {
  const result = CreateHabitsSchema.safeParse(req.body);
  const foundPet = getPetById.safeParse(req.query);

  if (!result.success) {
    res.status(400).json({ errors: result.error });
    return;
  }
    const newHabit: Habits = {
      habitId: habitIdCounter.value++,
      petId: result.data.petId,
      name: foundPet.data.name,
      category: result.data.category,
      targetFrequency: 0,
      statBoost: null,
    }
    if ( result.data.category === 'social'){
      newHabit.statBoost.push('happiness');
     }
  };
// find category push to statBoost 
    // const categoryFind = [...Habits];
    // const categoryFound =  categoryFind.find(() => categoryFind.category === categoryFound); 

  petHabit.push(newHabit);
  res.status(201).json(newHabit);
}
