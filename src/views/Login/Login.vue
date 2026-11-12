<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { toast } from 'vue-sonner';

import { useAuth } from '../../composables/auth';

import Input from '../../components/Input/Input.vue';
import Button from '../../components/button/Button.vue';
import { redirectToUrl } from '../../utils';

type Mode = "login" | "register"

const MIN_PASSWORD_LENGTH = 6
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const route = useRoute()
const router = useRouter()
const { isLoading, login, register } = useAuth()

const mode = ref<Mode>(route.query.mode === "register" ? "register" : "login")
const isRegister = computed(() => mode.value === "register")

const firstname = ref("")
const lastname = ref("")
const email = ref("")
const password = ref("")

const errorMessage = ref<string | null>(null)
const confirmationEmail = ref<string | null>(null)

const canSubmit = computed(() => {
  if (isLoading.value || !email.value.trim() || !password.value) return false
  if (isRegister.value) return !!firstname.value.trim() && !!lastname.value.trim()

  return true
})

watch([firstname, lastname, email, password], () => {
  errorMessage.value = null
})

const switchMode = (value: Mode) => {
  mode.value = value
  password.value = ""
  errorMessage.value = null
  confirmationEmail.value = null

  router.replace({ query: { ...route.query, mode: value === "register" ? "register" : undefined } })
}

const redirectAfterAuth = (message: string) => {
  const redirect = typeof route.query.redirect === "string" ? route.query.redirect : "/"

  redirectToUrl(redirect, router, () => toast.success(message))
}

const handleLogin = async () => {
  const result = await login(email.value.trim(), password.value)

  if (!result.success) {
    errorMessage.value = result.error
    return
  }

  redirectAfterAuth("Connexion réussie")
}

const handleRegister = async () => {
  if (!EMAIL_PATTERN.test(email.value.trim())) {
    errorMessage.value = "Cette adresse e-mail n’est pas valide."
    return
  }

  if (password.value.length < MIN_PASSWORD_LENGTH) {
    errorMessage.value = `Le mot de passe doit contenir au moins ${MIN_PASSWORD_LENGTH} caractères.`
    return
  }

  const result = await register({
    firstname: firstname.value.trim(),
    lastname: lastname.value.trim(),
    email: email.value.trim(),
    password: password.value,
  })

  if (!result.success) {
    errorMessage.value = result.error
    return
  }

  if (result.needsConfirmation) {
    confirmationEmail.value = email.value.trim()
    return
  }

  redirectAfterAuth(`Bienvenue ${firstname.value.trim()} !`)
}

const handleSubmit = () => {
  if (!canSubmit.value) return

  errorMessage.value = null

  return isRegister.value ? handleRegister() : handleLogin()
}
</script>

<template>
  <div class="login">
    <div v-if="confirmationEmail" class="login__card login__card--centered">
      <h1 class="login__title">Vérifiez vos e-mails</h1>
      <p class="login__subtitle">
        Un lien de confirmation a été envoyé à <strong>{{ confirmationEmail }}</strong>.
        Cliquez dessus pour activer votre compte, puis connectez-vous.
      </p>

      <Button variant="primary" full-width class="login__submit" @click="switchMode('login')">
        Retour à la connexion
      </Button>
    </div>

    <form v-else class="login__card" novalidate @submit.prevent="handleSubmit">
      <header class="login__header">
        <h1 class="login__title" style="margin-bottom: 24px;">
          {{ isRegister ? "Créer un compte" : "Connexion" }}
        </h1>
      </header>

      <div class="login__fields">
        <Transition name="login-names">
          <div v-if="isRegister" class="login__row">
            <Input
              v-model="firstname"
              label="Prénom"
              autocomplete="given-name"
            />

            <Input
              v-model="lastname"
              label="Nom"
              autocomplete="family-name"
            />
          </div>
        </Transition>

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
          :autocomplete="isRegister ? 'new-password' : 'current-password'"
          :invalid="!!errorMessage"
        />

        <p v-if="isRegister && !errorMessage" class="login__hint">
          {{ MIN_PASSWORD_LENGTH }} caractères minimum
        </p>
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
        <template v-if="isRegister">
          {{ isLoading ? "Création…" : "Créer mon compte" }}
        </template>
        <template v-else>
          {{ isLoading ? "Connexion…" : "Se connecter" }}
        </template>
      </Button>

      <p class="login__switch">
        <template v-if="isRegister">
          Déjà un compte ?
          <button type="button" class="login__link" @click="switchMode('login')">
            Se connecter
          </button>
        </template>
        <template v-else>
          Pas encore de compte ?
          <button type="button" class="login__link" @click="switchMode('register')">
            Créer un compte
          </button>
        </template>
      </p>

      <RouterLink to="/programmation" class="login__back">
        Continuer sans se connecter
      </RouterLink>
    </form>
  </div>
</template>

<style lang="css" scoped>
@import url("./Login.css");
</style>
