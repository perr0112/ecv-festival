<script setup lang="ts">
defineProps<{
  expanded: boolean;
  controls: string;
}>();

defineEmits<{
  toggle: [];
}>();
</script>

<template>
  <button
    type="button"
    class="burger-menu"
    :aria-expanded="expanded"
    :aria-controls="controls"
    @click="$emit('toggle')"
  >
    <span class="burger-menu__label">Menu</span>
    <img
      src="/programmation/icons/burger-icon.svg"
      alt=""
      class="burger-menu__icon"
    />
  </button>
</template>

<style lang="css" scoped>
@import url("./BurgerMenu.css");
</style>
