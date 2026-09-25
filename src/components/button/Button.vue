<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "tertiary" | "danger" | "ghost";
    type?: "button" | "submit" | "reset";
    fullWidth?: boolean;
  }>(),
  {
    variant: "primary",
    type: "button",
    fullWidth: false,
  },
);
</script>

<template>
  <button
    :type="type"
    class="button"
    :class="[`button--${variant}`, { 'button--full-width': fullWidth }]"
  >
    <span class="button__label"><slot /></span>
    <span v-if="$slots.icon" class="button__icon"><slot name="icon" /></span>
  </button>
</template>

<style lang="css" scoped>
@import url("./Button.css");
</style>
