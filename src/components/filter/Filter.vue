<script setup lang="ts">
defineProps<{
  label: string;
  placeholder: string;
}>();
</script>

<template>
  <div class="filter">
    <p class="filter__label">{{ label }}</p>
    <div class="filter__control">
      <span class="filter__placeholder">{{ placeholder }}</span>
      <img
        src="/programmation/icons/chevron-icon.svg"
        alt=""
        class="filter__chevron"
      />
    </div>
  </div>
</template>

<style lang="css" scoped>
@import url("./Filter.css");
</style>
