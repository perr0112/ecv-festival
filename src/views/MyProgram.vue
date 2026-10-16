

<script setup lang="ts">
import MyProgramEvent from '../components/myProgram.vue'
import { getEventsOfMyReservation, deleteReservation } from '../../utils/handlers/events.ts'
import { onMounted, ref } from 'vue';
import type { Event } from '../types/Event.ts';

const events = ref<Event[]>([]);

onMounted(async () => {
  events.value = await getEventsOfMyReservation();
})

async function removeReservation(idToDelete: number) {
  await deleteReservation(idToDelete);
  events.value = events.value.filter(item => item.id !== idToDelete);
}


</script>

<template>
  <header>
  </header>
  <main>
    <div v-if="events.length">
      <MyProgramEvent v-for="(event) in events" :key="event.id"
      :event="event" @delete="removeReservation"/>
    </div>
    <p v-else>
      Aucun événement à afficher.
    </p>
  </main>
</template>

