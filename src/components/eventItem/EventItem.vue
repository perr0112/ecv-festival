<script setup lang="ts">
withDefaults(
  defineProps<{
    day: string;
    month: string;
    locations: string[];
    tags?: string[];
    roundedBottom?: boolean;
  }>(),
  {
    roundedBottom: true,
  },
);
</script>

<template>
  <div
    class="event-item"
    :class="{ 'event-item--flat-bottom': !roundedBottom }"
  >
    <div class="event-item__col event-item__col--date">
      <p>{{ day }}</p>
      <p>{{ month }}</p>
    </div>
    <div class="event-item__col event-item__col--locations">
      <p v-for="location in locations" :key="location">{{ location }}</p>
    </div>
    <div v-if="tags?.length" class="event-item__col event-item__col--tags">
      <p v-for="tag in tags" :key="tag">{{ tag }}</p>
    </div>
  </div>
</template>

<style lang="css" scoped>
@import url("./EventItem.css");
</style>
