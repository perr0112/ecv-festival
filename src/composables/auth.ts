import { computed, ref } from "vue";
import type { AuthChangeEvent, AuthUser, Session } from "@supabase/supabase-js";

import type { AuthComposable, User } from "../types";

import { fetchProfile, supabase } from "../utils";
import { useAuthStore } from "../stores/auth";

const user = ref<AuthUser | null>(null);
const profile = ref<User | null>(null);

const loading = ref(false);
let alreadyInit = false;

const initUser = () => {
  // Early return
  if (alreadyInit) return;
  alreadyInit = true;

  // https://supabase.com/docs/reference/javascript/auth-onauthstatechange
  supabase.auth.onAuthStateChange(async (event, session) => {
    console.log("event emitted", event);

    const currentUser: AuthUser | null = session?.user ?? null;

    if (currentUser) {
      user.value = currentUser;

      console.log("inside initUser", profile.value, currentUser);

      if (profile.value?.id !== currentUser.id) {
        const userProfile = await fetchProfile(currentUser.id);
        profile.value = userProfile;

        useAuthStore().storeUser(profile.value);
      }

      loading.value = false;
    }
  });
};

export function useAuth(): AuthComposable {
  initUser();

  const isAuthenticated = computed(() => !!user.value);

  // const login = async (email: string, pwd: string) => {
  //   loading.value = true
  //   await supabase.auth.signInWithPassword({ email, password: pwd })
  //   loading.value = false
  // }

  const login = async (email: string, pwd: string) => {
    loading.value = true;
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pwd,
      });

      if (error) {
        return { success: false as const, error: error.message };
      }

      return { success: true as const, user: data.user };
    } catch (e) {
      return {
        success: false as const,
        error: e,
      };
    } finally {
      loading.value = false;
    }
  };

  const logout = () => supabase.auth.signOut();

  return {
    user,
    profile,
    isLoading: loading,
    isAuthenticated,
    login,
    logout,
  };
}
