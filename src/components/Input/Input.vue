<script setup lang="ts">
import { computed, ref, useId } from "vue";

const props = withDefaults(
  defineProps<{
    label: string
    type?: "text" | "email" | "password"
    autocomplete?: string
    invalid?: boolean
  }>(),
  {
    type: "text",
    invalid: false,
  },
);

const model = defineModel<string>({ default: "" })

const id = useId()
const isPasswordVisible = ref(false)

const inputType = computed(() =>
  props.type === "password" && isPasswordVisible.value ? "text" : props.type,
)
</script>

<template>
  <div
    class="input"
    :class="{
      'input--invalid': invalid,
      'input--password': type === 'password',
    }"
  >
    <input
      :id
      v-model="model"
      :type="inputType"
      :autocomplete
      :aria-invalid="invalid || undefined"
      placeholder=" "
      class="input__field"
    />
    <label :for="id" class="input__label">{{ label }}</label>

    <button
      v-if="type === 'password'"
      type="button"
      class="input__toggle"
      :aria-pressed="isPasswordVisible"
      @click="isPasswordVisible = !isPasswordVisible"
    >
      {{ isPasswordVisible ? "Masquer" : "Afficher" }}
    </button>
  </div>
</template>

<style lang="css" scoped>
@import url("./Input.css");
</style>
