<script setup lang="ts">
import { onMounted, ref } from "vue";
import { toast } from "vue-sonner";

import Button from "../../components/button/Button.vue";
import Footer from "../../components/footer/Footer.vue";
import MyProgramEvent from "../../components/eventMyProgram/myProgram.vue";
import { getEventsOfMyReservation, deleteReservation } from "../../utils/handlers/events.ts";
import type { MyEventPreview } from "../../types/Event.ts";

import data from "../../data/details-my-programmation.json";

const events = ref<MyEventPreview[]>([]);
const loaded = ref(false);

onMounted(async () => {
  try {
    events.value = await getEventsOfMyReservation();
  } catch {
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

<style lang="css" scoped>
@import url("./MyProgram.css");
</style>
