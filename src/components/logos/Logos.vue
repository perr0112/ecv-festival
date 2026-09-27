<script setup lang="ts">
defineProps<{
  images: { src: string; alt: string }[];
}>();
</script>

<template>
  <div class="logos">
    <div v-for="image in images" :key="image.src" class="logos__item">
      <img :src="image.src" :alt="image.alt" class="logos__image" />
    </div>
  </div>
</template>

<style lang="css" scoped>
@import url("./Logos.css");
</style>
