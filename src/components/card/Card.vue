<script setup lang="ts">
import { useFavoritesStore } from "../../stores/favorites";

const props = defineProps<{
  id: string;
  image: string;
  title: string;
  hour: string;
  subtitle: string;
}>();

const favoritesStore = useFavoritesStore();
</script>

<template>
  <div class="card">
    <img :src="image" alt="" class="card__image" />
    <div class="card__panel">
      <div class="card__row">
        <p class="card__title">{{ title }}</p>
        <button
          type="button"
          class="card__bookmark"
          :class="{ 'card__bookmark--active': favoritesStore.isFavorite(id) }"
          :aria-pressed="favoritesStore.isFavorite(id)"
          :aria-label="
            favoritesStore.isFavorite(id)
              ? 'Retirer des favoris'
              : 'Ajouter aux favoris'
          "
          @click="favoritesStore.toggleFavorite(props.id)"
        >
          <svg viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M10.1333 3.48333C10.1333 3.13356 9.84978 2.85 9.5 2.85C9.15022 2.85 8.86667 3.13356 8.86667 3.48333V8.86667H3.48333C3.13356 8.86667 2.85 9.15022 2.85 9.5C2.85 9.84978 3.13356 10.1333 3.48333 10.1333H8.86667V15.5167C8.86667 15.8664 9.15022 16.15 9.5 16.15C9.84978 16.15 10.1333 15.8664 10.1333 15.5167V10.1333H15.5167C15.8664 10.1333 16.15 9.84978 16.15 9.5C16.15 9.15022 15.8664 8.86667 15.5167 8.86667H10.1333V3.48333Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
      <div class="card__details">
        <p class="card__hour">{{ hour }}</p>
        <p class="card__subtitle">{{ subtitle }}</p>
      </div>
    </div>
  </div>
</template>

<style lang="css" scoped>
@import url("./Card.css");
</style>
