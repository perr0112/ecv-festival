import { defineStore } from "pinia";

import type { User } from "../types/"

export const useAuthStore = defineStore("user", {
  state: () => ({
    user: null as User | null,
  }),
  getters: {
    getUser: (state) => state.user,
    isAuthenticated: (state) => !!state.user?.id,
  },
  actions: {
    storeUser(user: User | null) {
      this.user = user
    },
    cleanData() {
      this.user = null
    },
  },
});
