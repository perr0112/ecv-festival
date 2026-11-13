<script setup lang="ts">
import { onMounted, ref } from "vue";
import Button from "../../components/button/Button.vue";
import Card from "../../components/card/Card.vue";
import Footer from "../../components/footer/Footer.vue";
import { getHighlightedEvents } from "../../utils/handlers/events.ts";
import type { HighligtedEventPreview } from "../../types/Event.ts";

const HIGHLIGHTS_COUNT = 3;

const events = ref<HighligtedEventPreview[]>([]);

const formatHour = (date?: string) =>
  date
    ? new Date(date).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
    : "";

onMounted(async () => {
  try {
    events.value = (await getHighlightedEvents()).slice(0, HIGHLIGHTS_COUNT);
  } catch {
    events.value = [];
  }
});
</script>

<template>
  <main class="home">
    <section class="home-hero" aria-labelledby="home-title">
      <img class="home-hero__img home-hero__tree" src="/home/tree_and_arm.png" alt="" />
      <img class="home-hero__img home-hero__branch" src="/home/little_flower.png" alt="" />
      <img class="home-hero__img home-hero__mushrooms" src="/home/mushrooms.png" alt="" />
      <img class="home-hero__img home-hero__fern" src="/programmation/images/hero-illustration.png" alt="" />
      <img class="home-hero__img home-hero__flower" src="/home/big_flower.png" alt="" />

      <div class="home-hero__heading">
        <h1 id="home-title" class="home-hero__title">
          <span class="home-hero__word home-hero__word--top">HUMAIN</span>
          <span class="home-hero__word home-hero__word--low">VÉGÉTAUX</span>
        </h1>
        <p class="home-hero__subtitle">UN DESTIN COMMUN ?</p>
      </div>
    </section>

    <section class="home-infos" aria-label="Informations pratiques">
      <p class="home-infos__cell home-infos__cell--date">15→19 SEPT. 2026</p>
      <p class="home-infos__cell">AIX-EN-PROVENCE, ARLES, AUBAGNE &amp; MARSEILLE</p>
      <p class="home-infos__cell">GRATUIT</p>
    </section>

    <section class="home-edition" aria-labelledby="home-edition-title">
      <img class="home-edition__fern" src="/my-programmation/images/fougere.png" alt="" />

      <img
        class="home-edition__photo"
        src="/home/people_at_event.png"
        alt="Visiteurs réunis autour d'une démonstration lors d'une précédente édition du festival"
      />

      <div class="home-edition__block">
        <div class="home-edition__heading">
          <p class="home-edition__edition">7ème édition</p>
          <h2 id="home-edition-title" class="home-edition__title">Le Festival 2026</h2>
        </div>
        <div class="home-edition__bottom">
          <p class="home-edition__text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae facilisis tellus.
          </p>
          <Button class="home__cta">En savoir +</Button>
        </div>
      </div>
    </section>

    <section class="home-highlights" aria-labelledby="home-highlights-title">
      <h2 id="home-highlights-title" class="home-highlights__title">TEMPS FORTS</h2>

      <div v-if="events.length" class="home-highlights__cards">
        <Card
          v-for="event in events"
          :key="event.id"
          variant="highlight"
          :id="event.id.toString()"
          :image="event.image_url ?? ''"
          random-image
          :title="event.title"
          :hour="formatHour(event.date)"
          :subtitle="event.subtitle ?? ''"
        />
      </div>
      <p v-else class="home-highlights__empty">Les temps forts seront bientôt annoncés.</p>

      <div class="home-highlights__action">
        <Button type="link" href="/programmation" class="home__cta">Voir le programme</Button>
      </div>
    </section>
  </main>
</template>

<style lang="css" scoped>
@import url("./Home.css");
</style>
