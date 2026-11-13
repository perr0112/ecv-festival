import {supabase} from '../../utils/supabase';

export async function getEvents() {
    const {data, error} = await supabase
    .from('events')
    .select('*')

    if (error) {
        console.error('Erreur lors de la récupération des événements :', error.message)
        throw error
    }

    return data;
}

export async function getReservationIds() {
    const { data, error } = await supabase
    .from('reservations')
    .select('idEvent')

    if (error) {
        console.error('Erreur lors de la récupération des événements de "mon programme" :', error.message)
        throw error
    }

    console.log('1. Réservations brutes :', data)

    return data;

}

export async function getEventsOfMyReservation() {

    const eventIdsDictionaryFormat = await getReservationIds();

    console.log("GATE 1: IDS = " + eventIdsDictionaryFormat)


    if (!eventIdsDictionaryFormat || eventIdsDictionaryFormat.length === 0) {
        console.log('2. Stop : Aucune réservation trouvée dans le premier tableau !')
        return []
    }


    const eventIds = eventIdsDictionaryFormat.map((item) => item.idEvent)
    console.log('2. IDs extraits pour le .in() :', eventIds)

    
    const { data, error } = await supabase
    .from('events')
    .select('*')
    .in('id', eventIds)

    console.log("GATE 2: data = " + data)

    if (error) {
        console.error('Erreur lors de la récupération des événements de "mon programme" :', error.message)
        throw error
    }

    console.log('3. Événements finaux renvoyés :', data)

    return data;

}

export async function getHighlightedEvents() {
    
    const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('isHighlighted', 'TRUE')

    console.log("GATE 2: data = " + data)

    if (error) {
        console.error('Erreur lors de la récupération des événements" :', error.message)
        throw error
    }

    console.log('3. Événements finaux renvoyés :', data)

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

    const showState = getEventsOfMyReservation();
    console.log(showState)

    return true;
}