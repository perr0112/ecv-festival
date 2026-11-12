<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    day: string;
    year: string;
    locations: string[];
    tags?: string[];
    roundedBottom?: boolean;
  }>(),
  {
    roundedBottom: true,
  },
);

type TYPE_TAG = {
  tag: string;
  index: number;
}

const tags = computed<TYPE_TAG[]>(() =>
  (props.tags ?? []).map((tag, index) => ({ tag, index })),
);
</script>

<template>
  <div
    class="event-item"
    :class="{ 'event-item--flat-bottom': !roundedBottom }"
  >
    <div class="event-item__col event-item__col--date">
      <p>{{ day }}</p>
      <p>{{ year }}</p>
    </div>
    <div class="event-item__col event-item__col--locations">
      <p v-for="location in locations" :key="location">{{ location }}</p>
    </div>
    <div v-if="tags?.length" class="event-item__col event-item__col--tags">
      <p v-for="tag in tags" :key="tag.index">
        {{ tag.tag }} {{ tag.index === tags.length - 1 ? null : " &nbsp;" }}
      </p>
    </div>
  </div>
</template>

<style lang="css" scoped>
@import url("./EventItem.css");
</style>
