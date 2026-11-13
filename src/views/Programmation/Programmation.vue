<script setup lang="ts">
/* ============================ */
// #region Imports
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";

import Button from "../../components/button/Button.vue";
import EventItem from "../../components/eventItem/EventItem.vue";
import EventLocationHighlight from "../../components/eventLocationHighlight/EventLocationHighlight.vue";
import Card from "../../components/card/Card.vue";
import SidePanel from "../../components/SidePanel/SidePanel.vue";

import { useSidePanel } from "../../composables/sidePanel";
import { useCartStore } from "../../stores/cart";
import { useFestivalStore } from "../../stores/festival";
import {
  formatDuration,
  getRandomEventImage,
  formatFullDateFr,
  formatHour,
  formatPrice,
  formatSpeakerFullName,
  toDateKey,
} from "../../utils";
import type { Event } from "../../types";
// #endregion
/* ============================ */

const festival = useFestivalStore();
const cart = useCartStore();

const route = useRoute();

const selectedEvent = ref<Event | null>(null);
const {
  isOpen: isPanelOpen,
  open: openPanel,
  close: closePanel,
  closeThenNavigate,
  handleClosed: handlePanelClosed,
} = useSidePanel("event");

const selectedSpeakers = computed(() =>
  selectedEvent.value ? festival.getSpeakersOfEvent(selectedEvent.value.id) : [],
);

const openEvent = (event: Event) => {
  selectedEvent.value = event;
  openPanel();
};

const resultsLabel = computed(() => {
  const count = festival.events.length;
  return `${count} événement${count > 1 ? "s" : ""}`;
});

watch(
  () => route.query.event,
  (eventId) => {
    const event = festival.events.find((e) => e.id === Number(eventId));
    if (event) openEvent(event);
  },
  { immediate: true },
);
</script>

<template>
    <div class="programmation">

        <!-- SidePanel -->
        <SidePanel
            :open="isPanelOpen"
            @close="closePanel"
            @closed="handlePanelClosed"
        >
            <template #header>
                <template v-if="selectedEvent">{{ selectedEvent.title }}</template>
            </template>

            <template #content>
                <div v-if="selectedEvent" class="event-details">
                    <img
                        :key="selectedEvent.id"
                        :src="getRandomEventImage(selectedEvent.id, 1200)"
                        alt=""
                        class="event-details__image"
                        @error="($event.target as HTMLImageElement).hidden = true"
                    />

                    <div class="event-details__meta">
                        <p class="event-details__date">
                            {{ formatFullDateFr(toDateKey(selectedEvent.date)) }}, {{ formatHour(selectedEvent.date) }}
                            <span v-if="formatDuration(selectedEvent.duration)" class="event-details__muted">
                                ({{ formatDuration(selectedEvent.duration) }})
                            </span>
                        </p>
                        <p>
                            {{ selectedEvent.place }}
                            <span class="event-details__muted">
                                – {{ [selectedEvent.adresse, selectedEvent.city].filter(Boolean).join(", ") }}
                            </span>
                        </p>
                        <p class="event-details__tags">
                            <span v-if="festival.getCategoryOfEvent(selectedEvent)" class="event-details__tag">
                                {{ festival.getCategoryOfEvent(selectedEvent)?.name }}
                            </span>
                            <span v-if="selectedEvent.subtitle">{{ selectedEvent.subtitle }}</span>
                            <span v-if="selectedEvent.maxParticipants" class="event-details__muted">
                                · {{ selectedEvent.maxParticipants }} places
                            </span>
                        </p>
                    </div>

                    <p v-if="selectedEvent.description" class="event-details__text">
                        {{ selectedEvent.description }}
                    </p>

                    <p v-if="selectedEvent.conditions" class="event-details__conditions">
                        <strong>Conditions d’accès :</strong> {{ selectedEvent.conditions }}
                    </p>

                    <div v-if="selectedSpeakers.length">
                        <h3 class="event-details__heading">Avec</h3>

                        <ul class="event-details__speakers">
                            <li v-for="speaker in selectedSpeakers" :key="speaker.id">
                                <RouterLink
                                    v-slot="{ href }"
                                    :to="{ name: 'speakers', query: { speaker: speaker.id } }"
                                    custom
                                >
                                    <a
                                        :href="href"
                                        class="event-details__speaker"
                                        @click.prevent="closeThenNavigate({ name: 'speakers', query: { speaker: speaker.id } })"
                                    >
                                        <img
                                            v-if="speaker.image_url"
                                            :src="speaker.image_url"
                                            alt=""
                                            class="event-details__speaker-image"
                                        />
                                        <span v-else class="event-details__speaker-image" />

                                        {{ formatSpeakerFullName(speaker) }}
                                    </a>
                                </RouterLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </template>

            <template #footer>
                <div v-if="selectedEvent" class="event-details__footer">
                    <p class="event-details__price">
                        Tarif : <strong>{{ formatPrice(selectedEvent.price) }}</strong>
                    </p>

                    <Button
                        v-if="cart.has(selectedEvent.id)"
                        variant="secondary"
                        @click="closeThenNavigate({ name: 'cart' })"
                    >
                        Voir le panier
                    </Button>
                    <Button v-else @click="cart.add(selectedEvent.id)">
                        Ajouter au panier
                    </Button>
                </div>
            </template>
        </SidePanel>
        <!-- ///////// -->

        <div class="programmation__top container bg-primary">
            <section class="programmation__hero">
                <h1 class="title hero-title">
                    Programme 2026
                </h1>
                <div class="programmation__hero-actions">
                    <Button variant="primary" full-width>
                        Programme complet (PDF)
                    </Button>

                    <Button variant="primary" full-width>
                        Kit de médiation (PDF)
                    </Button>
                </div>

                <img
                    src="/programmation/images/hero-illustration.png"
                    alt="Hero illustration"
                    class="programmation__hero-illustration"
                    id="floating-illustration"
                />
            </section>

            <section class="programmation__summary">
                <RouterLink
                    v-for="day in festival.eventsByDate"
                    :key="day.dateKey"
                    :to="{ query: route.query, hash: `#jour-${day.dateKey}` }"
                    class="programmation__summary-link"
                >
                    <EventItem
                        :day="day.date.toUpperCase()"
                        :year="day.year"
                        :locations="day.cities"
                        :rounded-bottom="true"
                    />
                </RouterLink>
            </section>

            <p class="programmation__details-link">
                <span>Voir en détails</span>
                <span class="programmation__details-link-line">
                    les programmes
                    <img src="/programmation/icons/arrow-icon.svg" alt="" />
                </span>
            </p>
        </div>

        <section class="programmation__all-events container">
            <div class="programmation__section-header">
                <h2 class="programmation__section-title">
                    Tous nos événements
                </h2>

                <p class="programmation__results-count" aria-live="polite">
                    {{ resultsLabel }}
                </p>
            </div>

            <TransitionGroup name="programmation-list" tag="div" class="programmation__days">
                <section
                    v-for="day in festival.eventsByDate"
                    :key="day.dateKey"
                    :id="`jour-${day.dateKey}`"
                    class="programmation__featured"
                >
                    <EventItem
                        :day="day.date.toUpperCase()"
                        :year="day.year"
                        :locations="day.cities"
                        :tags="day.conditions"
                        :rounded-bottom="false"
                    />

                    <EventLocationHighlight :cities="day.cities" />

                    <TransitionGroup name="programmation-list" tag="div" class="programmation__cards">
                        <Card
                            v-for="event in day.events"
                            :key="event.id"
                            :id="event.id"
                            :image="event.image_url"
                            random-image
                            :title="event.title"
                            :hour="formatHour(event.date)"
                            :subtitle="event.subtitle ?? undefined"
                            @click="openEvent(event)"
                        />
                    </TransitionGroup>
                </section>
            </TransitionGroup>
        </section>
    </div>
</template>

<style lang="css" scoped>
@import url("./Programmation.css");
</style>
