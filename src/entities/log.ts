export type Pet = {
  id: number; // auto gen
  petId: number; // existing
  habitId: number; // existing
  date: string; //ISO 8601 date req
  note: string; //optional. 200 char max
};
