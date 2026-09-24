// Définir le contrat/interface pour les évenements

export interface myProgramEvent {
  id: string;
  day: string;
  month: string;
  place: string;
  city: string;
}

export const events: myProgramEvent[] = [
  {
    id: "evenement-a",
    day: "1",
    month: "février",
    place: "1 rue du Vieu Port",
    city: "Marseille",
  },
  {
    id: "evenement-b",
    day: "2",
    month: "février",
    place: "4 rue du Vieu Port",
    city: "Marseille",
  },
  {
    id: "evenement-c",
    day: "1",
    month: "3 février",
    place: "20 rue du Vieu Port",
    city: "Marseille",
  },
    
]