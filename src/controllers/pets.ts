import { Request, Response } from 'express';
import { Pet } from '../entities/pets.js';
import { petIdCounter, pets } from '../models/pets.js';
import { CreatePetSchema, GetPetId, GetPetsQuery } from '../validators/pets.js';

export function createPet(req: Request, res: Response): void {
  const result = CreatePetSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ errors: result.error });
    return;
  }

  const newPet: Pet = {
    id: petIdCounter.value++,
    name: result.data.name,
    species: result.data.species,
    happiness: 50,
    hunger: 50,
    energy: 50,
    lastFedAt: new Date(),
  };

  pets.push(newPet);
  res.status(201).json(newPet);
}

export function getPets(req: Request, res: Response): void {
  const result = GetPetsQuery.safeParse(req.query);

  if (!result.success) {
    res.status(400).json({ errors: result.error });
    return;
  }

  const { givenSpecies, minHappiness } = result.data;

  console.log(`received species: ${givenSpecies}`);
  console.log(`received happiness: ${minHappiness}`);

  const filteredPets = [...pets];
  console.log(filteredPets);

  for (const pet of pets) {
    console.log(pet);
    if (const foundSpecies = (pets.find(species) => pet.species === givenSpecies);){
      givenSpecies.push(filteredPets);
      return;
    }
    if (species === givenSpecies){
      givenSpecies.push(filteredPets);
      return;
    }
    if (happiness >= minHappiness){
      minHappiness.push(filteredPets);
      return;
    }
    }
  }

  res.status(200).json(filteredPets);
}

export function getPetById(req: Request, res: Response): void {
  // validate client data
  const result = GetPetId.safeParse(req.params);

  // send error response if invalid
  if (!result.success) {
    res.status(404).json({ errors: result.error });
    return;
  }

  // extract the client data
  const { petId } = result.data;

  const petsId = pets.find((pet) => pet.id === petId);
  console.log(petsId);
  // how do I use the id to read the other data I need to console.log()
  res.status(200).json(petId);
}
