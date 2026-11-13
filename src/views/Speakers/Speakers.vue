<script setup lang="ts">
/* ============================ */
// #region Imports
import { computed, ref, useTemplateRef, watch } from "vue";
import { useRoute } from "vue-router";

import Card from "../../components/card/Card.vue";
import SidePanel from "../../components/SidePanel/SidePanel.vue";

import { useSidePanel } from "../../composables/sidePanel";
import { useFestivalStore } from "../../stores/festival";
import {
  formatFullDateFr,
  formatHour,
  formatSpeakerFullName,
  formatSpeakerName,
  toDateKey,
} from "../../utils";
import type { Speaker } from "../../types";
// #endregion
/* ============================ */

const festival = useFestivalStore();

const route = useRoute();

const selectedSpeaker = ref<Speaker | null>(null);
const {
  isOpen: isPanelOpen,
  open: openPanel,
  close: closePanel,
  closeThenNavigate,
  handleClosed: handlePanelClosed,
} = useSidePanel("speaker");

const speakerEvents = computed(() =>
  selectedSpeaker.value ? festival.getEventsOfSpeaker(selectedSpeaker.value.id) : [],
);

const grid = useTemplateRef<HTMLElement>("grid");

const openSpeaker = (speaker: Speaker) => {
  selectedSpeaker.value = speaker;
  openPanel();
};

watch(
  () => route.query.speaker,
  (speakerId) => {
    const speaker = festival.speakers.find((s) => s.id === Number(speakerId));
    if (speaker) openSpeaker(speaker);
  },
  { immediate: true },
);

const scrollToGrid = () => {
  grid.value?.scrollIntoView({ behavior: "smooth" });
};
</script>

<template>
  <div class="speakers">

    <section class="speakers__hero container bg-primary">
      <h1 class="speakers__title">Nos intervenants</h1>

      <div class="speakers__hero-body">
        <img
          src="/programmation/images/hero-illustration.png"
          alt=""
          class="speakers__hero-illustration"
        />

        <p class="speakers__intro">
          La communauté des « Joueuses &amp; Joueurs » est constituée de
          l’ensemble des intervenants aux tables rondes et dispositifs de
          création du Festival des Sciences et des Arts (Jeu de l’Oie) ainsi
          que de l’équipe d’organisation.
        </p>

        <button
          type="button"
          class="speakers__scroll"
          aria-label="Voir la liste des intervenants"
          @click="scrollToGrid"
        >
          <svg viewBox="0 0 48 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M24 4V58M24 58L6 40M24 58L42 40"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>

    <section ref="grid" class="speakers__list container">
      <p v-if="!festival.speakers.length" class="speakers__status">
        Aucun intervenant à afficher pour le moment.
      </p>

      <div v-else class="speakers__grid">
        <Card
          v-for="speaker in festival.speakers"
          :key="speaker.id"
          :id="speaker.id"
          :image="speaker.image_url"
          :title="formatSpeakerName(speaker)"
          class="speakers__card"
          @click="openSpeaker(speaker)"
        />
      </div>
    </section>

    <!-- SidePanel -->
    <SidePanel
      :open="isPanelOpen"
      @close="closePanel"
      @closed="handlePanelClosed"
    >
      <template #header>
        <template v-if="selectedSpeaker">
          {{ formatSpeakerFullName(selectedSpeaker) }}
        </template>
      </template>

      <template #content>
        <div v-if="selectedSpeaker" class="speaker-details">
          <img
            v-if="selectedSpeaker.image_url"
            :src="selectedSpeaker.image_url"
            :alt="formatSpeakerFullName(selectedSpeaker)"
            class="speaker-details__image"
          />

          <p v-if="selectedSpeaker.description" class="speaker-details__bio">
            {{ selectedSpeaker.description }}
          </p>
          <p v-else class="speaker-details__muted">Pas encore de biographie.</p>

          <div>
            <h3 class="speaker-details__heading">
              Événements <span class="speaker-details__muted">({{ speakerEvents.length }})</span>
            </h3>

            <p v-if="!speakerEvents.length" class="speaker-details__muted">
              Aucun événement prévu pour le moment.
            </p>

            <ul v-else class="speaker-details__events">
              <li v-for="event in speakerEvents" :key="event.id">
                <RouterLink
                  v-slot="{ href }"
                  :to="{ name: 'programmation', query: { event: event.id } }"
                  custom
                >
                  <a
                    :href="href"
                    class="speaker-details__event"
                    @click.prevent="closeThenNavigate({ name: 'programmation', query: { event: event.id } })"
                  >
                    <span class="speaker-details__event-title">{{ event.title }}</span>
                    <span class="speaker-details__muted">
                      {{ formatFullDateFr(toDateKey(event.date)) }}, {{ formatHour(event.date) }} – {{ event.city }}
                    </span>
                  </a>
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </template>
    </SidePanel>
    <!-- ///////// -->

  </div>
</template>

<style lang="css" scoped>
@import url("./Speakers.css");
</style>
