<script setup lang="ts">
import { ref } from 'vue';

import { useAuth } from '../../composables/auth';

import Input from '../../components/Input/Input.vue';
import Button from '../../components/button/Button.vue';

const emailRef = ref<string>("")
const passwordRef = ref<string>("")

const { isLoading, login } = useAuth()

const handleLogin = async () => {
  await login("john.doe@gmail.com", "test123")
}
</script>

<template>
    <div class="container container-form">

        <div class="form-content">
            <h3 class="title low-title">Espace connexion</h3>

            <Input
                label="E-mail"
            />

            <Input
                label="Mot de passe"
            />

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
