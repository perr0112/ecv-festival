<script setup lang="ts">
/* ============================ */
// #region Imports
import { computed, ref, watch } from "vue";
import { useRoute, useRouter, type LocationQueryRaw } from "vue-router";

import Button from "../../components/button/Button.vue";
import EventItem from "../../components/eventItem/EventItem.vue";
import EventLocationHighlight from "../../components/eventLocationHighlight/EventLocationHighlight.vue";
import Filter from "../../components/filter/Filter.vue";
import Card from "../../components/card/Card.vue";
import SidePanel from "../../components/SidePanel/SidePanel.vue";

import { useSidePanel } from "../../composables/sidePanel";
import { useFestivalStore } from "../../stores/festival";
import {
  formatDuration,
  getRandomEventImage,
  formatEventsByDate,
  formatFullDateFr,
  formatHour,
  formatPrice,
  formatSpeakerFullName,
  toDateKey,
} from "../../utils";
import type { Event, FilterOption } from "../../types";
// #endregion
/* ============================ */

const festival = useFestivalStore();

const route = useRoute();
const router = useRouter();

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

/* ============================ */
// #region Filtres

const updateQuery = (patch: LocationQueryRaw) =>
  router.replace({ query: { ...route.query, ...patch } });

const selectedDay = computed<string | null>({
  get: () => (typeof route.query.jour === "string" ? route.query.jour : null),
  set: (value) => updateQuery({ jour: value ?? undefined }),
});

const selectedCategory = computed<number | null>({
  get: () => {
    const value = Number(route.query.theme);
    return Number.isInteger(value) && value > 0 ? value : null;
  },
  set: (value) => updateQuery({ theme: value === null ? undefined : String(value) }),
});

const hasActiveFilters = computed(() => selectedDay.value !== null || selectedCategory.value !== null);

const resetFilters = () => updateQuery({ jour: undefined, theme: undefined });

const matchesDay = (event: Event, day: string | null) => !day || toDateKey(event.date) === day;
const matchesCategory = (event: Event, categoryId: number | null) =>
  !categoryId || event.category_id === categoryId;

const filteredEvents = computed(() =>
  festival.events.filter(
    (event) => matchesDay(event, selectedDay.value) && matchesCategory(event, selectedCategory.value),
  ),
);

const filteredEventsByDate = computed(() => formatEventsByDate(filteredEvents.value));

const dayOptions = computed<FilterOption<string>[]>(() =>
  festival.eventsByDate.map((day) => ({
    value: day.dateKey,
    label: `${day.date} ${day.year}`,
    count: day.events.filter((event) => matchesCategory(event, selectedCategory.value)).length,
  })),
);

const categoryOptions = computed<FilterOption<number>[]>(() =>
  festival.categories
    .filter((category) => festival.events.some((event) => event.category_id === category.id))
    .map((category) => ({
      value: category.id,
      label: category.name,
      count: festival.events.filter(
        (event) => event.category_id === category.id && matchesDay(event, selectedDay.value),
      ).length,
    })),
);

const resultsLabel = computed(() => {
  const count = filteredEvents.value.length;
  return `${count} événement${count > 1 ? "s" : ""}`;
});

// #endregion
/* ============================ */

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
                <p v-if="selectedEvent" class="event-details__price">
                    Tarif : <strong>{{ formatPrice(selectedEvent.price) }}</strong>
                </p>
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
                <EventItem
                    v-for="day in festival.eventsByDate"
                    :key="day.dateKey"
                    :day="day.date.toUpperCase()"
                    :year="day.year"
                    :locations="day.cities"
                    :rounded-bottom="true"
                />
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

            <!-- <div class="programmation__filters">
                <Filter
                    v-model="selectedDay"
                    label="Jour du festival"
                    placeholder="Choisissez un jour"
                    all-label="Tous les jours"
                    :options="dayOptions"
                />

                <Filter
                    v-model="selectedCategory"
                    label="Thème abordé"
                    placeholder="Choisissez un thème"
                    all-label="Tous les thèmes"
                    :options="categoryOptions"
                />

                <Button
                    variant="danger"
                    :disabled="!hasActiveFilters"
                    @click="resetFilters"
                >
                    Nettoyer tous les filtres
                    <template #icon>
                        <img
                            src="/programmation/icons/clear-filters-icon.svg"
                            alt=""
                        />
                    </template>
                </Button>
            </div> -->

            <TransitionGroup name="programmation-list" tag="div" class="programmation__days">
                <section
                    v-for="day in filteredEventsByDate"
                    :key="day.dateKey"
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

            <div v-if="!filteredEventsByDate.length" class="programmation__empty">
                <p>Aucun événement ne correspond à ces filtres.</p>

                <Button variant="secondary" @click="resetFilters">
                    Voir tous les événements
                </Button>
            </div>

        </section>
    </div>
</template>

<style lang="css" scoped>
@import url("./Programmation.css");
</style>
