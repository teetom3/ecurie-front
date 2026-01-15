export interface Animal {
  id: number;
  nom: string;
  type: string;
  race: string;
  age: number;
  poids: number;

  // Stats de vie
  sante: number;
  faim: number;
  fatigue: number;
  bonheur: number;

  // Aptitudes
  vitesse: number;
  endurance: number;
  agilite: number;
  dressage: number;
  saut: number;

  prixAchat: number;
  dateAchat: number;
}
