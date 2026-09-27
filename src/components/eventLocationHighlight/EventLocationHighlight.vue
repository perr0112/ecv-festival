<script setup lang="ts">
defineProps<{
  city: string;
  venue: string;
}>();
</script>

<template>
  <div class="event-location-highlight">
    <p class="event-location-highlight__city">{{ city }}</p>
    <div class="event-location-highlight__venue">
      <img
        src="/programmation/icons/pin-icon.svg"
        alt=""
        class="event-location-highlight__pin"
      />
      <p>{{ venue }}</p>
    </div>
  </div>
</template>

<style lang="css" scoped>
@import url("./EventLocationHighlight.css");
</style>
