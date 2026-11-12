<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { toast } from 'vue-sonner';

import { useAuth } from '../../composables/auth';

import Input from '../../components/Input/Input.vue';
import Button from '../../components/button/Button.vue';
import { redirectToUrl } from '../../utils';

const email = ref("")
const password = ref("")
const errorMessage = ref<string | null>(null)

const { isLoading, login } = useAuth()
const route = useRoute()
const router = useRouter()

const canSubmit = computed(() => !!email.value.trim() && !!password.value && !isLoading.value)

watch([email, password], () => {
  errorMessage.value = null
})

const handleLogin = async () => {
  if (!canSubmit.value) return

  errorMessage.value = null

  const result = await login(email.value.trim(), password.value)

  if (!result.success) {
    errorMessage.value = result.error
    return
  }

  const redirect = typeof route.query.redirect === "string" ? route.query.redirect : "/"

  redirectToUrl(redirect, router, () => toast.success("Connexion réussie"))
}
</script>

<template>
  <div class="login">
    <form class="login__card" novalidate @submit.prevent="handleLogin">
      <header class="login__header">
        <h1 class="login__title" style="margin-bottom: 24px;">Connexion</h1>
      </header>

      <div class="login__fields">
        <Input
          v-model="email"
          label="Adresse e-mail"
          type="email"
          autocomplete="email"
          :invalid="!!errorMessage"
        />

        <Input
          v-model="password"
          label="Mot de passe"
          type="password"
          autocomplete="current-password"
          :invalid="!!errorMessage"
        />
      </div>

      <p v-if="errorMessage" class="login__error" role="alert">
        {{ errorMessage }}
      </p>

      <Button
        type="submit"
        variant="primary"
        full-width
        :disabled="!canSubmit"
        class="login__submit"
      >
        {{ isLoading ? "Connexion…" : "Se connecter" }}
      </Button>

      <RouterLink to="/programmation" class="login__back">
        Continuer sans se connecter
      </RouterLink>
    </form>
  </div>
</template>

<style lang="css" scoped>
@import url("./Login.css");
</style>
