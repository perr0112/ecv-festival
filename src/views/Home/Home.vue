<script setup lang="ts">
import { onMounted, ref } from "vue";
import Button from "../../components/button/Button.vue";
import Card from "../../components/card/Card.vue";
import { getHighlightedEvents} from "../../utils/handlers/events.ts";
import type {HighligtedEventPreview} from "../../types/Event.ts"

const events = ref<HighligtedEventPreview[]>([]);

onMounted(async () => {
  events.value = await getHighlightedEvents();
})

</script>

<template>
  <header>
  </header>
  <main>
    <div class="container huge-header">
      <div class="column-spread2">
        <img class="huge-top-space rotate-left" src="../../public/home/mushrooms.png">
      </div>
      <div class="column-spread2 relative">
        <img class="width-100 bottom" src="../../public/programmation/images/hero-illustration.png">
      </div>
      <div class="column-spread4">
        <img src="../../public/home/tree_and_arm.png">
        <h1 class="top text-center">HUMAIN</h1>
        <h1 class="low text-center">VÉGÉTAUX</h1>
        <h2 class="text-center">UN DESTIN COMMUN ?</h2>
      </div>
      <div class="column-spread4">
        <div>
          <img class="top-space center" src="../../public/home/little_flower.png">
        </div>
        <img class="width-100" src="../../public/home/big_flower.png">
      </div>
    </div>
    <div class="event-item-my-program">
      <div class="event-item-my-program-part date">15 -> 19 SEPT. 2026</div>
      <div class="event-item-my-program-part">AIX-EN-PROVENCE, ARLES, AUBAGNE & MARSEILLE</div>
      <div class="event-item-my-program-part">GRATUIT</div>
    </div>
    <div class="center-main-image">
      <img src="./../../public/home/people_at_event.png">
    </div>
    <div>
      <div class="right block-secondary">
        <p>7ème édition</p>
        <p>Le Festival 2026</p>
        <p class="inline base-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae facilisis tellus.</p>
        <Button>En savoir +</Button>
      </div>
    </div>
    <div class="hightlighted">
      <p class="text-center">TEMPS FORTS</p>
      <div class="programmation__cards">
        <Card
          v-for="card in events"
          :key="card.id"
          :id="card.id.toString()"
          :image="card.image_url ?? ''"
          :title="card.title"
          :hour="card.date ? new Date(card.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : ''"
          :subtitle="card.subtitle ?? ''"
        />
      </div>
    </div>
  </main>
</template>

<style scoped>
@import url("../../styles/components-tokens-light.css");
@import url("../Programmation/Programmation.css");

h1.top {
  color: var(--text-primary-color);
  margin-bottom: -60px;
  position: relative;
  z-index: 2;
}

h1.low {
  color: var(--text-secondary-color);
}

h1 {
  font-family: inter, Helvetica, Arial, sans-serif;
  font-size: 96px;
}

h1, h2 {
  font-family: inter, Helvetica, Arial, sans-serif;
  font-weight: bold;
}

h2 {
  color: var(--text-primary-color);
  font-size: 48px;
}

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


</style>
