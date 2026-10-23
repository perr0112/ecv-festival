import type { Event } from '../../src/types';

import {supabase} from '../../utils/supabase';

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
