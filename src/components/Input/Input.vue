<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    type?: "text" | "password"
  }>(),
  {
    // Default values
    // ...
    type: "text"
  },
);
</script>

<template>
    <div class="input-container">
        <label>{{ label }}</label>
        <input
            :type
        />
    </div>
</template>

<style lang="css" scoped>
@import url("./Input.css");
</style>
