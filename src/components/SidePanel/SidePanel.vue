<script setup lang="ts">
import { onBeforeUnmount, useId, watch } from 'vue';

const props = withDefaults(
  defineProps<{
    open: boolean;
    title?: string;
    width?: string;
  }>(),
  {
    width: '560px',
  },
);

const emit = defineEmits<{
  close: [];
  closed: [];
}>();

const titleId = useId();

const close = () => emit('close');

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') close();
};

watch(
  () => props.open,
  (isOpen) => {
    // remove scroll on body
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen) document.addEventListener('keydown', handleKeydown);
    else document.removeEventListener('keydown', handleKeydown);
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  document.body.style.overflow = '';
  document.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <Teleport to="body">
    <Transition
      name="side-panel"
      appear
      :duration="{ enter: 700, leave: 400 }"
      @after-leave="emit('closed')"
    >
      <div v-if="open" class="side-panel">
        <div class="side-panel__overlay" @click="close" />

        <aside
          class="side-panel__panel"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title || $slots.header ? titleId : undefined"
          :style="{ '--side-panel-width': width }"
        >
          <header class="side-panel__header">
            <div :id="titleId" class="side-panel__title">
              <slot name="header">{{ title }}</slot>
            </div>

            <button
              type="button"
              class="side-panel__close"
              aria-label="Fermer le panneau"
              @click="close"
            >
              <svg viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.5 4.5L14.5 14.5M14.5 4.5L4.5 14.5"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />
              </svg>
            </button>
          </header>

          <div class="side-panel__content">
            <slot name="content" />
          </div>

          <footer v-if="$slots.footer" class="side-panel__footer">
            <slot name="footer" />
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="css" scoped>
@import url("./SidePanel.css");
</style>
