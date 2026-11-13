import { defineStore } from "pinia";
import { computed, ref } from "vue";

import type { Category, Event, EventSpeakerLink, Speaker } from "../types";
import {
  formatEventsByDate,
  getCategories,
  getEvents,
  getEventSpeakerLinks,
  getSpeakers,
  preloadImages,
  getRandomEventImage,
} from "../utils";

export const useFestivalStore = defineStore("festival", () => {
  const events = ref<Event[]>([]);
  const speakers = ref<Speaker[]>([]);
  const links = ref<EventSpeakerLink[]>([]);
  const categories = ref<Category[]>([]);

  const isLoaded = ref(false);
  let pending: Promise<void> | null = null;
  let imagesPending: Promise<void> | null = null;

  const eventsByDate = computed(() => formatEventsByDate(events.value));

  const categoriesById = computed(() => new Map(categories.value.map((c) => [c.id, c])));

  const speakersByEvent = computed(() => {
    const speakersById = new Map(speakers.value.map((s) => [s.id, s]));
    const map = new Map<number, Speaker[]>();

    for (const { event_id, speaker_id } of links.value) {
      const speaker = speakersById.get(speaker_id);
      if (!speaker) continue;

      const group = map.get(event_id);
      if (group) group.push(speaker);
      else map.set(event_id, [speaker]);
    }

    return map;
  });

  const eventsBySpeaker = computed(() => {
    const eventsById = new Map(events.value.map((e) => [e.id, e]));
    const map = new Map<number, Event[]>();

    for (const { event_id, speaker_id } of links.value) {
      const event = eventsById.get(event_id);
      if (!event) continue;

      const group = map.get(speaker_id);
      if (group) group.push(event);
      else map.set(speaker_id, [event]);
    }

    for (const group of map.values()) {
      group.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }

    return map;
  });

  const getSpeakersOfEvent = (eventId: number): Speaker[] =>
    speakersByEvent.value.get(eventId) ?? [];

  const getEventsOfSpeaker = (speakerId: number): Event[] =>
    eventsBySpeaker.value.get(speakerId) ?? [];

  const getCategoryOfEvent = (event: Event): Category | null =>
    (event.category_id && categoriesById.value.get(event.category_id)) || null;

  function load(force = false): Promise<void> {
    if (isLoaded.value && !force) return Promise.resolve();

    pending ??= Promise.all([
      getEvents(),
      getSpeakers(),
      getEventSpeakerLinks(),
      getCategories(),
    ])
      .then(([loadedEvents, loadedSpeakers, loadedLinks, loadedCategories]) => {
        events.value = loadedEvents;
        speakers.value = loadedSpeakers;
        links.value = loadedLinks;
        categories.value = loadedCategories;
        isLoaded.value = true;
      })
      .finally(() => {
        pending = null;
      });

    return pending;
  }
  async function preload(): Promise<void> {
    await load();

    imagesPending ??= preloadImages([
      // TEMPORAIRE : images Unsplash tant que l'hébergeur est en panne
      ...events.value.map((event) => getRandomEventImage(event.id)),
      ...speakers.value.map((speaker) => speaker.image_url),
    ]);

    console.log("++++++++++++++++++++")
    console.log(imagesPending)
    console.log("++++++++++++++++++++")

    await imagesPending;
  }

  return {
    events,
    speakers,
    categories,
    isLoaded,
    eventsByDate,
    getSpeakersOfEvent,
    getEventsOfSpeaker,
    getCategoryOfEvent,
    load,
    preload,
  };
});
