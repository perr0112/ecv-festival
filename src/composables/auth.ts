import { computed, ref } from "vue";
import type { AuthUser } from "@supabase/supabase-js";

import type { AuthComposable, User } from "../types";

import { fetchProfile, supabase } from "../../utils";

const user = ref<AuthUser | null>(null);
const profile = ref<User | null>(null);

const loading = ref(true);
let alreadyInit = false;

const initUser = () => {
  // Early return
  if (alreadyInit) return;
  alreadyInit = true;

  // supabase.auth.getSession().then((res) => {
  //   // data.session.user
  //   if (res && res.data.session) {
  //     const { user: userData } = res.data.session;
  //     user.value = userData
  //   }
  // });

  // https://supabase.com/docs/reference/javascript/auth-onauthstatechange
  supabase.auth.onAuthStateChange(async (event, session) => {
    console.log("event emitted", event)

    const currentUser: AuthUser | null = session?.user ?? null

    if (currentUser) {
      user.value = currentUser

      if (profile.value?.id !== currentUser.id) {
        const userProfile = await fetchProfile(currentUser.id)
        profile.value = userProfile
      } else {
        profile.value = null
      }

      loading.value = false
    }
  })
};

export function useAuth(): AuthComposable {
  initUser();

  const isAuthenticated = computed(() => !!user.value);

  const login = (email: string, pwd: string) =>
    supabase.auth.signInWithPassword({ email, password: pwd });

  const logout = () => supabase.auth.signOut();

  return {
    user,
    profile,
    loading,
    isAuthenticated,
    login,
    logout,
  };
}
