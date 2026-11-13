import type { EventSpeakerLink, Speaker } from "../../types"
import { supabase } from "../supabase"

export async function getSpeakers(): Promise<Speaker[]> {
  const { data, error } = await supabase
    .from("speakers")
    .select("*")
    .order("last_name", { ascending: true })
    .returns<Speaker[]>()

  if (error) {
    console.error("Erreur lors de la récupération des intervenants :", error.message)
    throw error
  }

  return data
}

/**
 * Retrieve the event <-> speaker links
 * (the join is resolved locally, see stores/festival.ts)
 */
export async function getEventSpeakerLinks(): Promise<EventSpeakerLink[]> {
  const { data, error } = await supabase
    .from("event_speakers")
    .select("event_id, speaker_id")
    .returns<EventSpeakerLink[]>()

  if (error) {
    console.error("Erreur lors de la récupération des intervenants :", error.message)
    throw error
  }

  return data
}

export const formatSpeakerName = (speaker: Speaker): string =>
  `${speaker.last_name.toUpperCase()} ${speaker.first_name}`

export const formatSpeakerFullName = (speaker: Speaker): string =>
  `${speaker.first_name} ${speaker.last_name}`
