<script setup lang="ts">
import { ref } from "vue";
import Logo from "../logo/Logo.vue";
import Logos from "../logos/Logos.vue";
import BurgerMenu from "../burgerMenu/BurgerMenu.vue";

defineProps<{
  logoLines: string[];
  partnerLogos: { src: string; alt: string }[];
  menuLinks: { label: string; to: string }[];
}>();

const menuId = "navigation-menu";
const isMenuOpen = ref(false);
</script>

<template>
  <nav class="navigation" aria-label="Navigation principale">
    <Logo :lines="logoLines" />

    <div class="navigation__end">
      <Logos class="navigation__logos" :images="partnerLogos" />
      <BurgerMenu
        :expanded="isMenuOpen"
        :controls="menuId"
        @toggle="isMenuOpen = !isMenuOpen"
      />
    </div>
    <ul v-if="isMenuOpen" :id="menuId" class="navigation__menu">
      <li v-for="link in menuLinks" :key="link.to">
        <RouterLink
          :to="link.to"
          class="navigation__menu-link"
          @click="isMenuOpen = false"
        >
          {{ link.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style lang="css" scoped>
@import url("./Navigation.css");
</style>
