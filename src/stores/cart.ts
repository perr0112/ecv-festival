import { defineStore } from "pinia";

export type CartItem = {
  eventId: number
  nbTicket: number
}

const STORAGE_KEY = "festival-cart"

const readStorage = (): CartItem[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")
  } catch {
    return []
  }
}

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: readStorage(),
  }),
  getters: {
    count: (state) => state.items.length,
    has: (state) => (eventId: number) =>
      state.items.some((item) => item.eventId === eventId),
  },
  actions: {
    save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
    add(eventId: number) {
      if (this.has(eventId)) return

      this.items.push({ eventId, nbTicket: 1 })
      this.save()
    },
    remove(eventId: number) {
      this.items = this.items.filter((item) => item.eventId !== eventId)
      this.save()
    },
    setTickets(eventId: number, nbTicket: number) {
      const item = this.items.find((item) => item.eventId === eventId)
      if (!item) return

      item.nbTicket = Math.max(1, nbTicket)
      this.save()
    },
    clear() {
      this.items = []
      this.save()
    },
  },
});
