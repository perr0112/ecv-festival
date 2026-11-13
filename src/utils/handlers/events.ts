/**
 * @file Format + retrieve
 * events data
 */

import type { Event, MyEventPreview, HighligtedEventPreview, EventsScopedByDate } from '../../types';
import { formatFullDateFr, getDayFromKey, getYearFromKey, toDateKey } from '../date';

import { supabase } from '../supabase';

const unique = (values: (string | null | undefined)[]): string[] =>
  [...new Set(values.filter((v): v is string => !!v?.trim()))]

export async function getEvents(): Promise<Event[]> {
    const {data, error} = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true })

    if (error) {
        console.error('Erreur lors de la récupération des événements :', error.message)
        throw error
    }

    return data;
}

/**
 * Retrieve all events scoped by date
 * @param events
 * @returns EventsScopedByDate | null
 */
export function formatEventsByDate(events: Event[]): EventsScopedByDate[] {
  const groups = new Map<string, Event[]>()

  for (const event of events) {
    const key = toDateKey(event.date)
    const group = groups.get(key)

    if (group) group.push(event)
    else groups.set(key, [event])
  }

  return [...groups.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([dateKey, dayEvents]) => {
        const sorted = [...dayEvents].sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        )

        return {
          dateKey,
          date: formatFullDateFr(dateKey),
          day: getDayFromKey(dateKey),
          year: getYearFromKey(dateKey),
          events: sorted,
          cities: unique(sorted.map((e) => e.city)),
          conditions: unique(sorted.map((e) => e.conditions)),
        }
      })
}

const getCurrentUserId = async (): Promise<string | null> => {
  const { data } = await supabase.auth.getSession()
  return data.session?.user.id ?? null
}

export async function getReservationIds() {
  const userId = await getCurrentUserId()
  if (!userId) return []

  const { data, error } = await supabase
    .from('reservations')
    .select('idEvent')
    .eq('idUser', userId)

  if (error) {
    console.error('Erreur lors de la récupération des événements de "mon programme" :', error.message)
    throw error
  }

  return data
}

export async function getEventsOfMyReservation(): Promise<MyEventPreview[]> {
  const reservationIds = await getReservationIds()

  if (!reservationIds || reservationIds.length === 0) {
    return []
  }

  const eventIds = reservationIds.map((item) => item.idEvent)

  const { data, error } = await supabase
    .from('events')
    .select('id, title, date, place, adresse, city, conditions')
    .in('id', eventIds)

  if (error) {
    console.error('Erreur lors de la récupération des événements de "mon programme" :', error.message)
    throw error
  }

  return data
}

export async function getHighlightedEvents(): Promise<HighligtedEventPreview[]> {

  const { data, error } = await supabase
  .from('events')
  .select('id, image_url, title, subtitle, date')
  .eq('isHighlighted', 'TRUE')

  if (error) {
      console.error('Erreur lors de la récupération des événements" :', error.message)
      throw error
  }

  return data;

}

export async function deleteReservation(eventId: number) {
  const userId = await getCurrentUserId()
  if (!userId) throw new Error("Utilisateur non connecté")

  const { error } = await supabase
    .from('reservations')
    .delete()
    .eq('idEvent', eventId)
    .eq('idUser', userId)

  if (error) {
    console.error("Erreur lors de la suppression de l'événements :", error.message)
    throw error
  }

  return true
}

/**
 * Valide le panier - et ajout d'une ligne pour chaque événement
 */
export async function createReservations(items: { eventId: number; nbTicket: number }[]) {
  const userId = await getCurrentUserId()
  if (!userId) throw new Error("Utilisateur non connecté")

  const { error } = await supabase
    .from('reservations')
    .insert(
      items.map((item) => ({
        idEvent: item.eventId,
        idUser: userId,
        nbTicket: item.nbTicket,
        dateReservation: new Date().toISOString(),
      })),
    )

  if (error) {
    console.error('Erreur lors de la réservation :', error.message)
    throw error
  }

  return true
}
