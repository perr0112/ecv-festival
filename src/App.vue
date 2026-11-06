<script setup lang="ts">
import { Toaster } from 'vue-sonner';
import 'vue-sonner/style.css'

import Navigation from './components/navigation/Navigation.vue';
import data from "./data/programmation.json";

import { useAuthStore } from './stores/auth';

useAuthStore();
</script>

<template>
  <div class="app-container">

    <!-- Main navigation component -->
    <Navigation
      :logo-lines="data.navigation.logoLines"
      :partner-logos="data.navigation.partnerLogos"
      :menu-links="data.navigation.menuLinks"
    />
    <!-- ------------------------- -->

    <Toaster richColors />

    <!-- Our router -->
    <RouterView />
    <!-- ---------- -->

</div>
</template>
