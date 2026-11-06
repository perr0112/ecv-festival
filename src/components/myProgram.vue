<script setup lang="ts">
import { computed } from 'vue';
import type {MyEventPreview} from '../types/Event';

const props = defineProps<{
    event: MyEventPreview;
}>()

const emit = defineEmits<{
  (e: 'delete', id: number): void
}>()

function handleDelete(id: number) {
  console.log("HandleDelete - Bouton cliqué")
  emit('delete', id)
}

const formattedDate = computed(() => {
  if (!props.event.date) return ''
  
  const dateObj = new Date(props.event.date)
  
  return dateObj.toLocaleDateString('fr-FR', {
    weekday: 'long',  
    day: 'numeric',  
    month: 'long',   
    year: 'numeric'  
  })
})

</script>

<template>
  <div class="event-item-my-program">
    <div class="event-item-my-program-part date">{{formattedDate}}</div>
    <div class="event-item-my-program-part">{{event.place}}, {{event.adresse}} {{event.city}}</div>
    <div class="event-item-my-program-part" style="border-right: 1px solid var(--eventItem-text-color, #1E80F1);">{{event.conditions}}
      <div @click="handleDelete(event.id)" class="close">
        <svg xmlns="http://www.w3.org/2000/svg" width="53" height="53" viewBox="0 0 53 53" fill="none">
          <rect width="53" height="53" rx="26.5" fill="black"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M36.7205 17.6295C37.0932 17.2567 37.0932 16.6524 36.7205 16.2796C36.3477 15.9068 35.7432 15.9068 35.3704 16.2796L26.5 25.1501L17.6295 16.2796C17.2567 15.9068 16.6524 15.9068 16.2796 16.2796C15.9068 16.6524 15.9068 17.2567 16.2796 17.6295L25.1501 26.5L16.2796 35.3704C15.9068 35.7432 15.9068 36.3477 16.2796 36.7205C16.6524 37.0932 17.2567 37.0932 17.6295 36.7205L26.5 27.8499L35.3704 36.7205C35.7432 37.0932 36.3477 37.0932 36.7205 36.7205C37.0932 36.3477 37.0932 35.7432 36.7205 35.3704L27.8499 26.5L36.7205 17.6295Z" fill="white"/>
        </svg>
      </div>
    </div>

  </div>

</template>

<style>
@import url("../styles/components-tokens-light.css");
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
  /* Body large bold */
  font-family: "Helvetica Neue";
  font-size: 26px;
  font-style: normal;
  line-height: normal;
}

.close {
  width: 53px;
  height: 53px;
  aspect-ratio: 1/1;
  fill: #000;
}

</style>
