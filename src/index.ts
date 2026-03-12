import 'dotenv/config'; // Load environment variables //
import express, { Express } from 'express';
import { getPetById } from './controllers/pets.js';

const app: Express = express();

app.use(express.json());

// --- Your routes will go below this line ---

import { createPet, getPets } from './controllers/pets.js';

app.post('/pets/createPet', createPet);
app.get('/pets/getPets', getPets);
app.get('/pet/:petId', getPetById);
// app.put('/pet/:petId, reName);
// app.delete('/pet/:petId, petAbandon);

// --- Your routes will go above this line ---

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Tender listening on http://localhost:${PORT}`);
});
