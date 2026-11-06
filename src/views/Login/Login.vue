<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Toaster, toast } from 'vue-sonner';
import 'vue-sonner/style.css'

import { useAuth } from '../../composables/auth';

import Input from '../../components/Input/Input.vue';
import Button from '../../components/button/Button.vue';
import { redirectToUrl } from '../../utils';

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
    toast.error(errorMessage.value)
    return
  }

  redirectToUrl("/", router, () => toast.success("Connexion réussie"))

}
</script>

<template>
    <div class="container container-form">

        <Toaster richColors />

        <div class="form-content">
            <h3 class="title low-title">Espace connexion</h3>

            <div class="form__inputs">
                <Input
                    label="E-mail"
                    v-model="emailRef"
                />

                <Input
                    label="Mot de passe"
                    v-model="passwordRef"
                />
            </div>

            <Button
                type="submit"
                variant="primary"
                :full-width="true"
                :disabled="isLoading"
                @click="handleLogin"
            >
                {{ isLoading ? "Chargement..." : "Se connecter" }}
            </Button>
        </div>
    </div>
</template>

<style lang="css" scoped>
@import url("./Login.css");
</style>
