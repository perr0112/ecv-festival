<script setup lang="ts">
import Logo from "../logo/Logo.vue";
import Logos from "../logos/Logos.vue";
import BurgerMenu from "../burgerMenu/BurgerMenu.vue";

defineProps<{
  logoLines: string[];
  partnerLogos: { src: string; alt: string }[];
}>();
</script>

<template>
  <nav class="navigation" aria-label="Navigation principale">
    <Logo :lines="logoLines" />
    <div class="navigation__end">
      <Logos class="navigation__logos" :images="partnerLogos" />
      <BurgerMenu />
    </div>
  </nav>
</template>

<style lang="css" scoped>
@import url("./Navigation.css");
</style>
