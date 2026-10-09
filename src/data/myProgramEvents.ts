// Définir le contrat/interface pour les évenements

export interface myProgramEvent {
  id: string;
  created_at: number;
  date: string;
  duration: string;  
  place: string;
  adresse: string;
  title: string;
  subtitle: string;
  price: number;
  description: string;
  maxParticipants: number;
  image_url: string;
  conditions: string;
  isHiglighted: boolean;
  category_id: number;
  city: string;
}

