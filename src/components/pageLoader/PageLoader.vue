<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';

const props = withDefaults(
  defineProps<{
    loading: boolean;
    delay?: number;
    minDuration?: number;
  }>(),
  {
    delay: 150,
    minDuration: 600,
  },
);

const isVisible = ref(false);

let shownAt = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

watch(
  () => props.loading,
  (loading) => {
    clearTimeout(timer);

    if (loading) {
      timer = setTimeout(() => {
        isVisible.value = true;
        shownAt = Date.now();
      }, props.delay);
      return;
    }

    if (!isVisible.value) return;

    const remaining = props.minDuration - (Date.now() - shownAt);
    timer = setTimeout(() => {
      isVisible.value = false;
    }, Math.max(0, remaining));
  },
  { immediate: true },
);

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <Transition name="page-loader">
    <div
      v-if="isVisible"
      class="page-loader"
      role="status"
      aria-live="polite"
      aria-label="Chargement en cours"
    >
      <div class="page-loader__content">
        <p class="page-loader__title">
          <span>Festival</span>
          <span>des sciences</span>
          <span>et des arts</span>
        </p>

        <div class="page-loader__bar" aria-hidden="true">
          <span class="page-loader__bar-fill" />
        </div>
      </div>
    </div>
  </Transition>
</template>

<style lang="css" scoped>
@import url("./PageLoader.css");
</style>
