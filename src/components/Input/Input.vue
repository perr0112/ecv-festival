<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    type?: "text" | "password"
  }>(),
  {
    // Default values
    type: "text"
  },
);

const model = defineModel()
</script>

<template>
    <div class="input-container">
        <label>{{ label }}</label>
        <input
            :type
            v-model="model"
        />
    </div>
</template>

<style lang="css" scoped>
@import url("./Input.css");
</style>
