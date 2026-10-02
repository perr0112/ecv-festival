<script setup lang="ts">
import Navigation from "../components/navigation/Navigation.vue";
import Button from "../components/button/Button.vue";
import EventItem from "../components/eventItem/EventItem.vue";
import EventLocationHighlight from "../components/eventLocationHighlight/EventLocationHighlight.vue";
import Filter from "../components/filter/Filter.vue";
import Card from "../components/card/Card.vue";
import data from "../data/programmation.json";
import { useFavoritesStore } from "../stores/favorites";

const favoritesStore = useFavoritesStore();
</script>

<template>
  <div class="programmation">
    <div class="programmation__top">
      <Navigation
        :logo-lines="data.navigation.logoLines"
        :partner-logos="data.navigation.partnerLogos"
        :menu-links="data.navigation.menuLinks"
      />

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

    <section class="programmation__all-events">
      <div class="programmation__section-header">
        <h2 class="programmation__section-title">{{ data.allEvents.title }}</h2>
        <p class="programmation__favorites-count">
          Mes favoris : {{ favoritesStore.count }}
        </p>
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
            <img src="/programmation/icons/clear-filters-icon.svg" alt="" />
          </template>
        </Button>
      </div>

      <div class="programmation__featured">
        <EventItem
          :day="data.allEvents.featuredEvent.day"
          :month="data.allEvents.featuredEvent.month"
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

    <section class="programmation__all-events">
      <div class="programmation__featured">
        <EventItem
          day="VENDREDI 18"
          :month="data.allEvents.featuredEvent.month"
          :locations="['Marseille', 'Mucem']"
          :tags="['Entrée payante sous conditions']"
          :rounded-bottom="false"
        />
        <EventLocationHighlight
          city="Marseille"
          venue="Mucem"
        />
      </div>

      <div class="programmation__cards">
        <Card
          v-for="card in data.allEvents.cards.slice(0, 2)"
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
