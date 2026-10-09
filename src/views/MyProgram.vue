

<script setup lang="ts">
//import { ref } from 'vue';
import MyProgramEvent from '../components/myProgram.vue'
import { getEvents } from '../../utils/handlers/events.ts'
import { onMounted, ref } from 'vue';
import type { myProgramEvent } from '../data/myProgramEvents.ts';

const events = ref<myProgramEvent[]>([]);

onMounted(async () => {
  events.value = await getEvents()
})


</script>

<template>
  <header>
  </header>
  <main>
    <div v-if="events.length">
      <MyProgramEvent v-for="(event) in events" :key="event.id"
      :event="event"/>
    </div>
    <p v-else>
      Aucun événement à afficher.
    </p>
  </main>
</template>

