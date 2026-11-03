/**
 * @file Format + retrieve
 * events data
 */

import type { Event, MyEventPreview, HighligtedEventPreview, EventsScopedByDate } from '../../types';

import { supabase } from '../supabase';

export async function getEvents(): Promise<Event[]> {
    const {data, error} = await supabase
        .from('events')
        .select('*')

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
 * -> { events, Event[], date: string } | null
 */
export function formatEventsByDate(events: Event[]): EventsScopedByDate | Map<string, Event[]> | null {
  const map = new Map<string, Event[]>()

  for (const event of events) {
    const key = toDateKey(event.date)
    const group = map.get(key)

    if (group) group.push(event)
    else map.set(key, [event])
  }

  // events.map((event: Event) => {
  //   const { date } = event

  //   if (map.has(date)) {
  //     const data = map.get(date)

  //     map.set(date, { ...data, ...event })
  //   } else {
  //     map.set(date, event)
  //   }
  // })

  return map
}

export async function getReservationIds() {
  const { data, error } = await supabase
    .from('reservations')
    .select('idEvent')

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
    .select('id, date, place, adresse, city, conditions')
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

export async function deleteReservation(reservationId: number) {
  const { error } = await supabase
    .from('reservations')
    .delete()
    .eq('id', reservationId)

  if (error) {
    console.error("Erreur lors de la suppression de l'événements :", error.message)
    throw error
  }

  return true
}

/**
 * Format date
 * @param date
 * @returns string
 */
function toDateKey(date: string | Date): string {
  const d = new Date(date)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')

  return `${y}-${m}-${day}`
}
