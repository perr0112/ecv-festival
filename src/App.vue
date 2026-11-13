<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { Toaster } from 'vue-sonner';
import 'vue-sonner/style.css'

import Footer from './components/footer/Footer.vue';
import Navigation from './components/navigation/Navigation.vue';
import PageLoader from './components/pageLoader/PageLoader.vue';

import data from "./data/programmation.json";

import { useAuthStore } from './stores/auth';
import { useLoaderStore } from './stores/loader';

useAuthStore();

const loader = useLoaderStore();

const route = useRoute();
const showFooter = computed(() => route.path !== '/login');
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

    <PageLoader :loading="loader.isLoading" />

    <!-- Our router -->
    <RouterView />
    <!-- ---------- -->

    <Footer v-if="showFooter" />
</div>
</template>
