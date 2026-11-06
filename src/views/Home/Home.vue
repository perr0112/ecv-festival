<script setup lang="ts">
import Button from "../../components/button/Button.vue";
</script>

<template>
  <header>
    <nav aria-label="Pages du site">
      <RouterLink to="/my-program">Mon Program</RouterLink>
      <RouterLink to="/programmation">Programmation</RouterLink>
    </nav>
  </header>
  <h1>App-Festival</h1>
  <Button>Button</Button>
</template>
