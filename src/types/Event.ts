// Définir le contrat/interface pour les évenements

export type Event = {
  address: string;
  city: string;
  created_at: string;
  date: string;
  id: number;
  place: string;
  price: number;
  title: string;

  category_id?: number;
  conditions?: string;
  description?: string;
  duration?: string;
  image_url?: string;
  isHiglighted?: boolean;
  maxParticipants?: number;
  subtitle?: string;
}

export type EventsScopedByDate = {
  events: Omit<Event, "date">
  date: string
}
