<script setup lang="ts">
import { computed, ref, watch } from "vue";

import { getRandomEventImage } from "../../utils/image";

const props = defineProps<{
  id: string | number;
  image?: string | null;
  title: string;
  hour?: string;
  subtitle?: string;
  // TEMPORAIRE : remplace l'image par une photo Unsplash (panne de l'hébergeur)
  randomImage?: boolean;
}>();

const emit = defineEmits(["click"])

const imageSrc = computed(() =>
  props.randomImage ? getRandomEventImage(props.id) : props.image,
)

const isImageLoaded = ref(false)
const hasImageError = ref(false)

watch(
  imageSrc,
  () => {
    isImageLoaded.value = false
    hasImageError.value = false
  },
)
</script>

<template>
  <div class="card">
    <img
      v-if="imageSrc && !hasImageError"
      :src="imageSrc"
      alt=""
      class="card__image"
      :class="{ 'card__image--loaded': isImageLoaded }"
      @load="isImageLoaded = true"
      @error="hasImageError = true"
    />

    <div class="card__panel" @click="emit('click')">
      <div class="card__row">
        <p class="card__title">{{ title }}</p>
        <span class="card__bookmark">
          <svg viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M10.1333 3.48333C10.1333 3.13356 9.84978 2.85 9.5 2.85C9.15022 2.85 8.86667 3.13356 8.86667 3.48333V8.86667H3.48333C3.13356 8.86667 2.85 9.15022 2.85 9.5C2.85 9.84978 3.13356 10.1333 3.48333 10.1333H8.86667V15.5167C8.86667 15.8664 9.15022 16.15 9.5 16.15C9.84978 16.15 10.1333 15.8664 10.1333 15.5167V10.1333H15.5167C15.8664 10.1333 16.15 9.84978 16.15 9.5C16.15 9.15022 15.8664 8.86667 15.5167 8.86667H10.1333V3.48333Z"
              fill="currentColor"
            />
          </svg>
        </span>
      </div>

      <div v-if="hour || subtitle" class="card__details">
        <p v-if="hour" class="card__hour">{{ hour }}</p>
        <p v-if="subtitle" class="card__subtitle">{{ subtitle }}</p>
      </div>
    </div>

</div>
</template>

<style lang="css" scoped>
@import url("./Card.css");
</style>
