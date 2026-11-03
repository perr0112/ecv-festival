// Définir le contrat/interface pour les évenements

export type Event = {
  adresse: string;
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

//    .select('id, date, place, adresse, city, conditions')

export type MyEventPreview = Pick<
  Event, 
  'id' | 'subtitle' | 'image_url' | 'date' | 'place' | 'adresse' | 'city' | 'conditions'
>

export type HighligtedEventPreview = Pick<
  Event, 
  'id' | 'title' | 'subtitle' | 'image_url' | 'date' | 'conditions'
>