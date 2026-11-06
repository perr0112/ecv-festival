<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";

import Button from "../../components/button/Button.vue";
import EventItem from "../../components/eventItem/EventItem.vue";
import EventLocationHighlight from "../../components/eventLocationHighlight/EventLocationHighlight.vue";
import Filter from "../../components/filter/Filter.vue";
import Card from "../../components/card/Card.vue";

import data from "../../data/programmation.json"; // à remplacer par l'appel Supabase

import { formatEventsByDate, getEvents, supabase } from "../../utils/index.ts";
import { useAuth } from "../../composables/auth.ts";

import type { Event } from "../../types/Event.ts";

const events = ref<Event[]>([]);
const eventsByDate = computed(() => formatEventsByDate(events.value));

watch(eventsByDate, (value) => {
    console.log("inside watch(), eventsByDate", value);
});

const dataAuth = useAuth();

onMounted(async () => {
    events.value = await getEvents();

    console.log("dataAuth()", dataAuth);
});
</script>

<template>
    <div class="programmation">
        <div class="programmation__top container bg-primary">
            <section class="programmation__hero">
                <h1 class="title hero-title">{{ data.hero.title }}</h1>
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
                    v-for="event in data.summaryEvents"
                    :key="event.id"
                    :day="event.day"
                    :month="event.month"
                    :locations="event.locations"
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

        <section class="programmation__all-events container">
            <div class="programmation__section-header">
                <h2 class="programmation__section-title">
                    {{ data.allEvents.title }}
                </h2>
            </div>

            <div class="programmation__filters">
                <Filter
                    v-for="filter in data.allEvents.filters"
                    :key="filter.label"
                    :label="filter.label"
                    :placeholder="filter.placeholder"
                />

                <Button variant="danger">
                    {{ data.allEvents.clearFiltersLabel }}
                    <template #icon>
                        <img
                            src="/programmation/icons/clear-filters-icon.svg"
                            alt=""
                        />
                    </template>
                </Button>
            </div>

            <div
                v-for="[date, dayEvents] in eventsByDate"
                class="programmation__featured"
            >
                <EventItem
                    :day="date"
                    :month="date"
                    :locations="data.allEvents.featuredEvent.locations"
                    :tags="data.allEvents.featuredEvent.tags"
                    :rounded-bottom="false"
                />
                <EventLocationHighlight
                    :city="data.allEvents.featuredEvent.highlight.city"
                    :venue="data.allEvents.featuredEvent.highlight.venue"
                />
            </div>

            <div class="programmation__cards">
                <Card
                    v-for="card in data.allEvents.cards"
                    :key="card.id"
                    :id="card.id"
                    :image="card.image"
                    :title="card.title"
                    :hour="card.hour"
                    :subtitle="card.subtitle"
                />
            </div>
        </section>
    </div>
</template>

<style lang="css" scoped>
@import url("./Programmation.css");
</style>
