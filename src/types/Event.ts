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

  category_id?: number | null;
  conditions?: string | null;
  description?: string | null;
  duration?: string | null;
  image_url?: string | null;
  isHighlighted?: boolean;
  maxParticipants?: number | null;
  subtitle?: string | null;
}

export type EventsScopedByDate = {
  dateKey: string
  date: string
  day: string
  year: string
  events: Event[]
  cities: string[]
  conditions: string[]
}



export type MyEventPreview = Pick<
  Event, 
  'id' | 'title' | 'subtitle' | 'image_url' | 'date' | 'place' | 'adresse' | 'city' | 'conditions'
>

export type HighligtedEventPreview = Pick<
  Event, 
  'id' | 'title' | 'subtitle' | 'image_url' | 'date' | 'conditions'
>
