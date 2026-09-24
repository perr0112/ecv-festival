

<script setup lang="ts">
//import { ref } from 'vue';
import MyProgramEvent from '../components/myProgram.vue'
import {events} from '../data/myProgramEvents.ts';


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

