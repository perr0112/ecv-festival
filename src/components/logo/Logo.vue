<script setup lang="ts">
defineProps<{
  lines: string[];
}>();
</script>

<template>
  <div class="logo">
    <p v-for="line in lines" :key="line" class="logo__line">{{ line }}</p>
  </div>
</template>

<style lang="css" scoped>
@import url("./Logo.css");
</style>
