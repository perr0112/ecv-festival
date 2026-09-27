import { defineStore } from "pinia";

export const useFavoritesStore = defineStore("favorites", {
  state: () => ({
    eventIds: [] as string[],
  }),
  getters: {
    count: (state) => state.eventIds.length,
    isFavorite: (state) => (eventId: string) =>
      state.eventIds.includes(eventId),
  },
  actions: {
    toggleFavorite(eventId: string) {
      const index = this.eventIds.indexOf(eventId);
      if (index === -1) {
        this.eventIds.push(eventId);
      } else {
        this.eventIds.splice(index, 1);
      }
    },
  },
});
