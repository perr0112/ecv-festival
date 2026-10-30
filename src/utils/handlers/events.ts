/**
 * @file Format + retrieve
 * events data
 */

import type { Event, EventsScopedByDate } from '../../types';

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
  console.log("e", events)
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
