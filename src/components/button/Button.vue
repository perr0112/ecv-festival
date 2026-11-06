<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    id?: string
    disabled?: boolean
    fullWidth?: boolean;
    href?: string;
    type?: "button" | "submit" | "reset" | "link";
    variant?: "primary" | "secondary" | "tertiary" | "danger" | "ghost";
  }>(),
  {
    disabled: false,
    variant: "primary",
    type: "button",
    fullWidth: false,
  },
);

const emit = defineEmits(["click"])

function handleClick() {
  if (!props.disabled) emit('click')
}
</script>

<template>
  <button
    v-if="type !== 'link'"
    :type="type"
    :id
    class="button"
    :class="[`button--${variant}`, { 'button--full-width': fullWidth, 'button--disabled': disabled }]"
    :disabled
    @click="handleClick"
  >
    <span class="button__label"><slot /> {{ disabled ? 'disabled' : 'not-disabled' }}</span>
    <span v-if="$slots.icon" class="button__icon"><slot name="icon" /></span>
  </button>

  <a
    v-else
    :href="href"
    :id
    class="button"
    :class="[`button--${variant}`, { 'button--full-width': fullWidth }]"
  >
    <span class="button__label"><slot /></span>
    <span v-if="$slots.icon" class="button__icon"><slot name="icon" /></span>
  </a>
</template>

<style lang="css" scoped>
@import url("./Button.css");
</style>
