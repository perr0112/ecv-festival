<script setup lang="ts">
import { ref } from 'vue';

import { useAuth } from '../../composables/auth';

import Input from '../../components/Input/Input.vue';
import Button from '../../components/button/Button.vue';
import { redirectToUrl } from '../../utils/router';
import { useRouter } from 'vue-router';

const emailRef = ref<string>("john.doe@gmail.com")
const passwordRef = ref<string>("test123")
const errorMessage = ref<string | null>(null)

const { isLoading, login } = useAuth()
const router = useRouter()

const handleLogin = async () => {
  errorMessage.value = null

  const result = await login(emailRef.value, passwordRef.value)

  if (!result.success) {
    errorMessage.value = result.error
    return
  }

  redirectToUrl("/", router)
}
</script>

<template>
    <div class="container container-form">

        <div class="form-content">
            <h3 class="title low-title">Espace connexion</h3>

            <Input
                label="E-mail"
                v-model="emailRef"
            />

            <Input
                label="Mot de passe"
                v-model="passwordRef"
            />

            <p v-if="errorMessage" class="form-error" role="alert">
              {{ errorMessage }}
            </p>

            <Button
                type="submit"
                variant="primary"
                @click="handleLogin"
            >
                {{ isLoading ? "Chargement" : "Se connecter" }}
            </Button>
        </div>
    </div>
</template>

<style lang="css" scoped>
@import url("./Login.css");
</style>
