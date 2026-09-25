<script setup lang="ts">
import Button from './components/button/Button.vue';
import type {events} from './data/myProgramEvents.ts';


console.log("app mounted")
</script>

<template>
  <RouterView />
  <header>
    <nav aria-label="Navigation principale">
      <a href="/my-program">Mon Program</a>
      <a href="/programmation">Programmation</a>
    </nav>
  </header>
  <h1>App-Festival</h1>
  <Button />
</template>

