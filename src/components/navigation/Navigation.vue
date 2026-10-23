<script setup lang="ts">
import { ref } from "vue";

import { useAuth } from "../../composables/auth.ts"

import BurgerMenu from "../burgerMenu/BurgerMenu.vue";
import Button from "../button/Button.vue";
import Logo from "../logo/Logo.vue";
import Logos from "../logos/Logos.vue";

defineProps<{
  logoLines: string[];
  partnerLogos: { src: string; alt: string }[];
  menuLinks: { label: string; to: string }[];
}>();

const menuId = "navigation-menu";
const isMenuOpen = ref(false);

const { loading, isAuthenticated, logout } = useAuth()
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

      <Button
        v-if="!isAuthenticated"
        type="link"
        variant="primary"
        href="/login"
        id="btn-login"
      >
        Se connecter
      </Button>
    </ul>
  </nav>
</template>

<style lang="css" scoped>
@import url("./Navigation.css");
</style>
