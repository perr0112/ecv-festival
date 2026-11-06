<script setup lang="ts">
defineProps<{
    lines: string[];
    href?: string;
}>();
</script>

<template>
    <component
        :is="href ? 'a' : 'div'"
        class="logo"
        :href="href"
        :aria-label="lines.join(' ')"
    >
        <span
            v-for="(line, index) in lines"
            :key="`${index}-${line}`"
            class="logo__line"
        >
            {{ line }}
        </span>
    </component>
</template>

<style lang="css" scoped>
@import url("./Logo.css");
</style>
