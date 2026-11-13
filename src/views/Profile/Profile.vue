<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, reactive, ref, watch } from 'vue';
import { toast } from 'vue-sonner';

import Button from '../../components/button/Button.vue';
import Input from '../../components/Input/Input.vue';

import { useAuth } from '../../composables/auth';
import { useAuthStore } from '../../stores/auth';
import { formatIdentity, updateProfile, upsertProfile } from '../../utils';

const CALLING_CODES = [
  { code: "33", label: "France (+33)" },
  { code: "32", label: "Belgique (+32)" },
  { code: "41", label: "Suisse (+41)" },
  { code: "352", label: "Luxembourg (+352)" },
  { code: "1", label: "Canada / États-Unis (+1)" },
  { code: "44", label: "Royaume-Uni (+44)" },
  { code: "49", label: "Allemagne (+49)" },
  { code: "34", label: "Espagne (+34)" },
  { code: "39", label: "Italie (+39)" },
  { code: "212", label: "Maroc (+212)" },
]

const authStore = useAuthStore()
const { user: profile } = storeToRefs(authStore)
const { user: authUser, profile: authProfile } = useAuth()

const form = reactive({
  firstname: "",
  lastname: "",
  countryCallingCode: "33",
  phoneNumber: "",
})

const isSaving = ref(false)
const errorMessage = ref<string | null>(null)

const email = computed(() => profile.value?.email ?? authUser.value?.email ?? "")

const initials = computed(() =>
  [form.firstname || profile.value?.firstname, form.lastname || profile.value?.lastname]
    .map((value) => value?.trim().charAt(0).toUpperCase() ?? "")
    .join(""),
)

const displayName = computed(() =>
  profile.value?.firstname ? formatIdentity(profile.value) : "Mon profil",
)

const initialValues = computed(() => ({
  firstname: profile.value?.firstname ?? "",
  lastname: profile.value?.lastname ?? "",
  countryCallingCode: profile.value?.countryCallingCode ?? "33",
  phoneNumber: profile.value?.phoneNumber ? String(profile.value.phoneNumber) : "",
}))

const isDirty = computed(() =>
  (Object.keys(form) as (keyof typeof form)[]).some(
    (key) => form[key].trim() !== initialValues.value[key],
  ),
)

const canSave = computed(() =>
  isDirty.value && !!form.firstname.trim() && !!form.lastname.trim() && !isSaving.value,
)

const resetForm = () => {
  Object.assign(form, initialValues.value)
  errorMessage.value = null
}

watch(initialValues, resetForm, { immediate: true })

watch(form, () => {
  errorMessage.value = null
})

/** 06 12 34 56 78 -> 612345678 */
const normalizePhone = (value: string): string =>
  value.replace(/[\s.\-()]/g, "").replace(/^0+/, "")

const handleSubmit = async () => {
  if (!canSave.value) return

  const id = profile.value?.id ?? authUser.value?.id
  if (!id) return

  const phone = normalizePhone(form.phoneNumber)

  if (phone && !/^\d{6,12}$/.test(phone)) {
    errorMessage.value = "Ce numéro de téléphone n’est pas valide."
    return
  }

  isSaving.value = true

  const patch = {
    firstname: form.firstname.trim(),
    lastname: form.lastname.trim(),
    countryCallingCode: phone ? form.countryCallingCode : null,
    phoneNumber: phone ? Number(phone) : null,
  }

  const updated = profile.value
    ? await updateProfile(id, patch)
    : await upsertProfile({ id, email: email.value, ...patch })

  isSaving.value = false

  if (!updated) {
    errorMessage.value = "Impossible d’enregistrer vos informations. Réessayez plus tard."
    return
  }

  authStore.storeUser(updated)
  authProfile.value = updated

  toast.success("Profil mis à jour")
}
</script>

<template>
  <div class="profile">
    <div class="profile__content">
      <header class="profile__header">
        <div class="profile__avatar">
          <img v-if="profile?.image_url" :src="profile.image_url" alt="" />
          <span v-else>{{ initials || "?" }}</span>
        </div>

        <div>
          <h1 class="profile__name">{{ displayName }}</h1>
          <p class="profile__email">{{ email }}</p>
        </div>
      </header>

      <form class="profile__card" novalidate @submit.prevent="handleSubmit">
        <h2 class="profile__title">Informations personnelles</h2>

        <div class="profile__row">
          <Input v-model="form.firstname" label="Prénom" autocomplete="given-name" />
          <Input v-model="form.lastname" label="Nom" autocomplete="family-name" />
        </div>

        <Input :model-value="email" label="Adresse e-mail" type="email" disabled />

        <div class="profile__phone">
          <div class="profile__select">
            <label for="calling-code" class="profile__select-label">Indicatif</label>
            <select id="calling-code" v-model="form.countryCallingCode" autocomplete="tel-country-code">
              <option v-for="item in CALLING_CODES" :key="item.code" :value="item.code">
                {{ item.label }}
              </option>
            </select>
          </div>

          <Input
            v-model="form.phoneNumber"
            label="Téléphone"
            type="tel"
            autocomplete="tel-national"
            :invalid="!!errorMessage"
          />
        </div>

        <p v-if="errorMessage" class="profile__error" role="alert">{{ errorMessage }}</p>

        <div class="profile__actions">
          <Button variant="ghost" :disabled="!isDirty || isSaving" @click="resetForm">
            Annuler
          </Button>

          <Button type="submit" variant="primary" :disabled="!canSave" class="profile__submit">
            {{ isSaving ? "Enregistrement…" : "Enregistrer" }}
          </Button>
        </div>
      </form>
    </div>
  </div>
</template>

<style lang="css" scoped>
@import url("./Profile.css");
</style>
