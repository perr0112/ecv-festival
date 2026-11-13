<script setup lang="ts">
import { computed } from "vue";
import type { MyEventPreview } from "../../types/Event";

const props = defineProps<{
  event: MyEventPreview;
  removeLabel?: string;
}>();

const emit = defineEmits<{
  (e: "delete", id: number): void;
}>();

// "mardi 15" / "septembre" : le mois passe à la ligne comme sur la maquette
const dayLabel = computed(() =>
  props.event.date
    ? new Date(props.event.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric" })
    : "",
);
const monthLabel = computed(() =>
  props.event.date
    ? new Date(props.event.date).toLocaleDateString("fr-FR", { month: "long" })
    : "",
);
</script>

<template>
  <article class="my-event">
    <h2 class="my-event__title">{{ event.title }}</h2>

    <p class="my-event__cell my-event__cell--date">
      <span>{{ dayLabel }}</span>
      <span>{{ monthLabel }}</span>
    </p>

    <p class="my-event__cell my-event__cell--place">
      <span>{{ event.place }},</span>
      <span>{{ event.city }}</span>
    </p>

    <p class="my-event__cell my-event__cell--conditions">{{ event.conditions }}</p>

    <button
      type="button"
      class="my-event__remove"
      :aria-label="removeLabel ?? 'Retirer de mon programme'"
      @click="emit('delete', event.id)"
    >
      <svg viewBox="0 0 53 53" fill="none" aria-hidden="true">
        <rect width="53" height="53" rx="26.5" fill="currentColor" />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M36.7205 17.6295C37.0932 17.2567 37.0932 16.6524 36.7205 16.2796C36.3477 15.9068 35.7432 15.9068 35.3704 16.2796L26.5 25.1501L17.6295 16.2796C17.2567 15.9068 16.6524 15.9068 16.2796 16.2796C15.9068 16.6524 15.9068 17.2567 16.2796 17.6295L25.1501 26.5L16.2796 35.3704C15.9068 35.7432 15.9068 36.3477 16.2796 36.7205C16.6524 37.0932 17.2567 37.0932 17.6295 36.7205L26.5 27.8499L35.3704 36.7205C35.7432 37.0932 36.3477 37.0932 36.7205 36.7205C37.0932 36.3477 37.0932 35.7432 36.7205 35.3704L27.8499 26.5L36.7205 17.6295Z"
          fill="#fff"
        />
      </svg>
    </button>
  </article>
</template>

<style lang="css" scoped>
.my-event {
  position: relative;
  display: grid;
  grid-template-columns: 555fr 301fr 840fr;
  min-height: clamp(130px, 10vw, 180px);
  border: 1px solid var(--eventitem-text-color);
  border-radius: var(--radius-200);
  background: var(--eventitem-bg-default);
  overflow: hidden;
}

.my-event__cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: clamp(20px, 2vw, 36px);
  border-left: 1px solid var(--eventitem-text-color);
  font-family: "Helvetica Neue", Arial, sans-serif;
  font-size: clamp(16px, 1.7vw, 30px);
  font-weight: 400;
  line-height: 1.1;
  text-align: center;
  text-transform: uppercase;
  color: var(--eventitem-text-color);
}

.my-event__title {
  grid-column: 1 / -1;
  padding: clamp(14px, 1.2vw, 20px) clamp(20px, 2vw, 36px);
  border-bottom: 1px solid var(--eventitem-text-color);
  font-family: "Helvetica Neue", Arial, sans-serif;
  font-size: clamp(18px, 1.6vw, 28px);
  font-weight: 700;
  line-height: 1.2;
  color: var(--eventitem-text-color);
}

.my-event__title + .my-event__cell {
  border-left: none;
}

.my-event__cell--date {
  font-weight: 700;
}

.my-event__cell--conditions {
  /* deux lignes équilibrées : "TOUT PUBLIC / SOUS CONDITIONS" */
  padding-inline: clamp(20px, 6vw, 100px);
  text-wrap: balance;
}

.my-event__remove {
  position: absolute;
  right: clamp(12px, 2.3vw, 40px);
  bottom: clamp(12px, 1.2vw, 21px);
  display: flex;
  width: clamp(36px, 3.07vw, 53px);
  height: clamp(36px, 3.07vw, 53px);
  padding: 0;
  border: none;
  border-radius: var(--radius-full);
  background: none;
  color: #000;
  cursor: pointer;
}

.my-event__remove svg {
  width: 100%;
  height: 100%;
}

.my-event__remove:hover {
  color: var(--danger-600);
}

.my-event__remove:focus-visible {
  outline: 3px solid var(--eventitem-text-color);
  outline-offset: 3px;
}

@media screen and (max-width: 900px) {
  .my-event {
    grid-template-columns: 1fr;
  }

  .my-event__cell {
    border-left: none;
    border-top: 1px solid var(--eventitem-text-color);
    padding-block: 20px;
  }

  .my-event__title + .my-event__cell {
    border-top: none;
  }

  .my-event__cell--conditions {
    padding-bottom: 72px;
  }
}
</style>
