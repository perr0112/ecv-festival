<script setup lang="ts">
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { toast } from "vue-sonner";

import Button from "../../components/button/Button.vue";
import { useCartStore } from "../../stores/cart";
import { useFestivalStore } from "../../stores/festival";
import { createReservations, formatFullDateFr, formatHour, formatPrice, toDateKey } from "../../utils";

const router = useRouter();
const cart = useCartStore();
const festival = useFestivalStore();

const isSubmitting = ref(false);

const lines = computed(() =>
  cart.items
    .map((item) => ({ ...item, event: festival.events.find((e) => e.id === item.eventId) }))
    .filter((line) => !!line.event),
);

const total = computed(() =>
  lines.value.reduce((sum, line) => sum + (line.event?.price ?? 0) * line.nbTicket, 0),
);

const validateCart = async () => {
  isSubmitting.value = true;

  try {
    await createReservations(cart.items);
    cart.clear();

    await router.push("/my-program");
    toast.success("Réservation confirmée ! Veuillez retrouvez vos événements dans votre programme.");
  } catch {
    toast.error("Impossible de valider le panier. Veuillez réessayer.");
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <main class="cart container bg-primary">
    <h1 class="title hero-title">Mon panier</h1>

    <ul v-if="lines.length" class="cart__list">
      <li v-for="line in lines" :key="line.eventId" class="cart__item">
        <div class="cart__info">
          <p class="cart__title">{{ line.event?.title }}</p>
          <p class="cart__meta">
            {{ formatFullDateFr(toDateKey(line.event!.date)) }}, {{ formatHour(line.event!.date) }}
            – {{ line.event?.place }}, {{ line.event?.city }}
          </p>
          <p class="cart__meta">{{ formatPrice(line.event!.price) }} / place</p>
        </div>

        <label class="cart__tickets">
          Places
          <input
            type="number"
            min="1"
            :value="line.nbTicket"
            @change="cart.setTickets(line.eventId, Number(($event.target as HTMLInputElement).value))"
          />
        </label>

        <Button variant="ghost" @click="cart.remove(line.eventId)">Retirer</Button>
      </li>
    </ul>

    <div v-else class="cart__empty">
      <p>Votre panier est vide.</p>
      <Button type="link" href="/programmation">Voir la programmation</Button>
    </div>

    <div v-if="lines.length" class="cart__summary">
      <p class="cart__total">Total : <strong>{{ formatPrice(total) }}</strong></p>

      <Button :disabled="isSubmitting" @click="validateCart">
        {{ isSubmitting ? "Validation…" : "Valider le panier" }}
      </Button>
    </div>
  </main>
</template>

<style lang="css" scoped>
@import url("./Cart.css");
</style>
