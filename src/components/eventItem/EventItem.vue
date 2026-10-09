<script setup lang="ts">
import { onMounted, ref } from 'vue';

const props = withDefaults(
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

const tags = ref<Array<TYPE_TAG> | null>(null);

type TYPE_TAG = {
  tag: string;
  index: number;
}

onMounted(() => {
  let res: Array<TYPE_TAG> = []

  props.tags?.forEach((tag, index) => {
    console.log(tag, index)

    res.push(
      {
        tag,
        index,
      }
    )
  })

  tags.value = res
})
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
      <p v-for="tag in tags" :key="tag.index">
        {{ tag.tag }} {{ tag.index === tags.length - 1 ? null : " -&nbsp;" }}
      </p>
    </div>
  </div>
</template>

<style lang="css" scoped>
@import url("./EventItem.css");
</style>
