export type Speaker = {
  id: number
  first_name: string
  last_name: string
  description: string | null
  image_url: string | null
}

/** Ligne de la table de liaison event_speakers */
export type EventSpeakerLink = {
  event_id: number
  speaker_id: number
}
