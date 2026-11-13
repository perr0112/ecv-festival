<script setup lang="ts">
import { onMounted, ref } from "vue";
<<<<<<< Updated upstream:src/views/Home.vue
import Button from "../components/button/Button.vue";
import Card from "../components/card/Card.vue";
import { getHighlightedEvents} from "../../utils/handlers/events.ts";
=======
import Button from "../../components/button/Button.vue";
import Card from "../../components/card/Card.vue";
import Footer from "../../components/footer/Footer.vue";
import { getHighlightedEvents } from "../../utils/handlers/events.ts";
import type { HighligtedEventPreview } from "../../types/Event.ts";

const HIGHLIGHTS_COUNT = 3;
>>>>>>> Stashed changes:src/views/Home/Home.vue

import type { Event } from '../types/Event.ts';

const events = ref<Event[]>([]);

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
<<<<<<< Updated upstream:src/views/Home.vue
      <div class="column-spread2 relative">
        <img class="width-100 bottom" src="../../public/programmation/images/hero-illustration.png">
      </div>
      <div class="column-spread4">
        <img src="../../public/home/tree_and_arm.png">
        <h1>HUMAIN</h1>
        <h1>VÉGÉTAUX</h1>
        <h1>UN DESTIN COMMUN ?</h1>
      </div>
      <div class="column-spread4">
        <div>
          <img class="top-space center" src="../../public/home/little_flower.png">
=======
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
>>>>>>> Stashed changes:src/views/Home/Home.vue
        </div>
      </div>
    </section>

    <!-- Temps forts -->
    <section class="home-highlights" aria-labelledby="home-highlights-title">
      <h2 id="home-highlights-title" class="home-highlights__title">TEMPS FORTS</h2>

      <div v-if="events.length" class="home-highlights__cards">
        <Card
          v-for="event in events"
          :key="event.id"
          variant="highlight"
          :id="event.id.toString()"
          :image="event.image_url ?? ''"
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

  <Footer />
</template>

<<<<<<< Updated upstream:src/views/Home.vue
<style scoped>
@import url("../styles/components-tokens-light.css");
@import url("./Programmation.css");


.huge-header {
  padding: 100px 0 0 0;
}

.huge-top-space {
  margin-top: 300px;
}

.top-space {
  margin-top: 100px;
}

.container {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
}

.column-spread2 {
  grid-column: span 2;
}

.column-spread4 {
  grid-column: span 4;
}

.width-100 {
  width: 100%;
}

.bottom {
  position: absolute;
  bottom: 0;
}

div:has(.right) {
  position: relative;
}

.right {
  position: absolute;
  right: 0;
}

.relative{
  position: relative;
}

.rotate-left {
  transform: rotate(-90deg);
}

.center {
  display: flex;
  justify-content: center;
  align-items: center; 
  width: 100%;     
}

.center img {
  max-height: 50px;
  width: auto;   
  max-width: 100%;       
  height: 50px !important; 
  width: auto !important;
}



.event-item-my-program {
  align-self: stretch;border-radius: var(--Radius-200, 8px) 0 0 var(--Radius-200, 8px);
  border-right: 1px solid var(--eventItem-text-color, #1E80F1);
  background: var(--EventItem-eventItem-bg-default, #FFF);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 100vw; 
  margin-bottom: 16px;
}

.event-item-my-program:hover {
  background: var(--eventitem-bg-hover);
}

.event-item-my-program-part.date {
  font-weight: 700;
}

.event-item-my-program-part {
  display: flex;
  width: auto;
  padding: 64px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-top: 1px solid var(--eventItem-text-color, #1E80F1);
  border-bottom: 1px solid var(--eventItem-text-color, #1E80F1);
  border-left: 1px solid var(--eventItem-text-color, #1E80F1);
  color: var(--eventItem-text-color, #1E80F1);
  text-align: center;
  font-family: "Helvetica Neue";
  font-size: 26px;
  font-style: normal;
  line-height: normal;
}

.center-main-image {
  display: flex; 
  justify-content: center;
}

.block-secondary {
  background-color: var(--block-secondary-bg);
  color: #ffff;
  margin-top:100px;
  padding: 50px 50px 70px 30px;
}

.block-secondary .base-text {
  width: 767px;
}

.inline {
  display: inline-block;
}

body p {
  font-family: Inter, Helvetica;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

main button {
  font-size: 32px;
}

.hightlighted {
  margin-top: 500px;

}

.text-center {
  display: flex;
  justify-content: center;
}


=======
<style lang="css" scoped>
@import url("./Home.css");
>>>>>>> Stashed changes:src/views/Home/Home.vue
</style>
