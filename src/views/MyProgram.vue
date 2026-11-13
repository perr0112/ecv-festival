

<script setup lang="ts">
<<<<<<< Updated upstream:src/views/MyProgram.vue
import MyProgramEvent from '../components/myProgram.vue'
import { getEventsOfMyReservation, deleteReservation } from '../../utils/handlers/events.ts'
import { onMounted, ref } from 'vue';
import type { Event } from '../types/Event.ts';
=======
import { onMounted, ref } from "vue";
import { toast } from "vue-sonner";

import Button from "../../components/button/Button.vue";
import Footer from "../../components/footer/Footer.vue";
import MyProgramEvent from "../../components/myProgram.vue";
import { getEventsOfMyReservation, deleteReservation } from "../../utils/handlers/events.ts";
import type { MyEventPreview } from "../../types/Event.ts";
>>>>>>> Stashed changes:src/views/Program/MyProgram.vue

import data from "../data/my-programmation.json";

<<<<<<< Updated upstream:src/views/MyProgram.vue
const events = ref<Event[]>([]);
=======
const events = ref<MyEventPreview[]>([]);
const loaded = ref(false);
>>>>>>> Stashed changes:src/views/Program/MyProgram.vue

onMounted(async () => {
  try {
    events.value = await getEventsOfMyReservation();
  } catch {
    // L'erreur est déjà loguée par le handler
    toast.error("Impossible de charger votre programme.");
  } finally {
    loaded.value = true;
  }
});

async function removeReservation(idToDelete: number) {
  try {
    await deleteReservation(idToDelete);
    events.value = events.value.filter((item) => item.id !== idToDelete);
  } catch {
    toast.error("Impossible de retirer cet événement.");
  }
}
</script>

<template>
  <main class="my-program">
    <section class="my-program__hero" aria-labelledby="my-program-title">
      <h1 id="my-program-title" class="my-program__title">{{ data.hero.title }}</h1>

<<<<<<< Updated upstream:src/views/MyProgram.vue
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
            :locations="`${event.place}, ${event.address}`"
          />
        </section>

        <a href="#" class="programmation__details-link">
          <span>{{ data.detailsLink.line1 }}</span>
          <span class="programmation__details-link-line">
            {{ data.detailsLink.line2 }}
            <img src="/programmation/icons/arrow-icon.svg" alt="" />
          </span>
        </a>
=======
      <div class="my-program__actions">
        <Button
          v-for="button in data.hero.buttons"
          :key="button.label"
          variant="primary"
          full-width
          class="my-program__action"
        >
          <svg
            v-if="button.icon === 'qr'"
            class="my-program__action-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <path d="M14 14h3v3h-3zM20 14v1M17 20h4M20 18v3" />
          </svg>
          {{ button.label }}
        </Button>
>>>>>>> Stashed changes:src/views/Program/MyProgram.vue
      </div>

      <img :src="data.hero.illustration" alt="" class="my-program__fern" />
    </section>

    <section class="my-program__list" aria-label="Événements de mon programme">
      <MyProgramEvent
        v-for="event in events"
        :key="event.id"
        :event="event"
        :remove-label="data.removeLabel"
        @delete="removeReservation"
      />

      <div v-if="loaded && !events.length" class="my-program__empty">
        <p>{{ data.emptyState.text }}</p>
        <Button type="link" href="/programmation">{{ data.emptyState.action }}</Button>
      </div>
    </section>
  </main>

  <Footer />
</template>

<<<<<<< Updated upstream:src/views/MyProgram.vue
<style>
@import url("./Programmation.css");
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
=======
<style lang="css" scoped>
@import url("./MyProgram.css");
>>>>>>> Stashed changes:src/views/Program/MyProgram.vue
</style>

