<script setup lang="ts">
import MyProgramEvent from '../../components/myProgram.vue'
import { getEventsOfMyReservation, deleteReservation } from '../../utils/handlers/events.ts'
import { onMounted, ref } from 'vue';
import type { MyEventPreview } from '../../types/Event.ts';

import data from "../../data/details-my-programmation.json";

const events = ref<MyEventPreview[]>([]);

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
  <main >
    <div class="programmation">
      <div class="programmation__top container bg-primary">

        <section class="programmation__hero">
          <h1 class="programmation__hero-title">{{ data.hero.title }}</h1>
          <div class="programmation__hero-actions">
            <Button
              v-for="button in data.hero.buttons"
              :key="button.label"
              variant="primary"
              full-width
            >
              {{ button.label }}
            </Button>
          </div>
          <img
            :src="data.hero.illustration"
            alt=""
            class="programmation__hero-illustration"
            id="floating-illustration"
          />
        </section>

        <section class="programmation__summary">
          <EventItem
            v-for="event in events"
            :key="event.id"
            :day="event.date.slice(8, 10)"
            :month="new Date(event.date).toLocaleDateString('fr-FR', { month: 'long' })"
            :locations="`${event.place}, ${event.adresse}`"
          />
        </section>

        <a href="#" class="programmation__details-link">
          <span>{{ data.detailsLink.line1 }}</span>
          <span class="programmation__details-link-line">
            {{ data.detailsLink.line2 }}
            <img src="/programmation/icons/arrow-icon.svg" alt="" />
          </span>
        </a>
      </div>
    </div>
    <h2 class="main">Mon programme</h2>
    <div v-if="events.length">
      <MyProgramEvent v-for="(event) in events" :key="event.id"
      :event="event" @delete="removeReservation"/>
    </div>
    <p v-else>
      Aucun événement à afficher.
    </p>
  </main>
</template>

<style>
@import url("../Programmation/Programmation.css");
h2.main {
  color: var(--text-primary-color, #1E80F1);
  font-family: "Helvetica Neue";
  font-size: 48px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
}

html {
  background-color: var(--block-main-bg);
}
</style>
