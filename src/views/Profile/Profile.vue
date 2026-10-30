<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAuthStore } from '../../stores/auth';
import { formatIdentity, formatPhoneNumber } from '../../utils';

const { user } = storeToRefs(useAuthStore())
</script>

<template>
    <div v-if="user">
        <p>
             {{ formatIdentity(user) }}
        </p>

        <p>
             {{ formatPhoneNumber(user) }}
        </p>

        <div class="profile-avatar">
            <img :src="user.image_url" alt="Your avatar" />
        </div>
    </div>
</template>

<style lang="css" scoped>
@import url("./Profile.css");
</style>
