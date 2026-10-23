<script setup lang="ts">
import { ref } from 'vue';

import { useAuth } from '../composables/auth';

import Input from '../components/Input/Input.vue';
import Button from '../components/button/Button.vue';

const emailRef = ref<string>("")
const passwordRef = ref<string>("")

const { user, profile, loading, isAuthenticated, login, logout } = useAuth()

const handleLogin = () => {
    // login(emailRef.value, passwordRef.value)
  login("john.doe@gmail.com", "test123")

  console.log("user------------", user)
  console.log("profile------------", profile)
  console.log("loading------------", loading)
  console.log("isAuthenticated------------", isAuthenticated)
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
                Se connecter
            </Button>
        </div>
    </div>
</template>

<style lang="css" scoped>
@import url("./Login.css");
</style>
