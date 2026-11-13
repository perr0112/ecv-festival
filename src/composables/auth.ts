import { computed, ref } from "vue";
import type { AuthChangeEvent, AuthUser, Session } from "@supabase/supabase-js";

import type { AuthComposable, AuthRegisterResponse, RegisterPayload, User } from "../types";

import { fetchProfile, sleep, supabase, upsertProfile } from "../utils";
import { useAuthStore } from "../stores/auth";
import { formatAuthError, getAuthErrorMessage } from "../utils/authError";

const user = ref<AuthUser | null>(null);
const profile = ref<User | null>(null);

const loading = ref(false);
let alreadyInit = false;

const initUser = () => {
  // Early return
  if (alreadyInit) return;
  alreadyInit = true;

  supabase.auth.onAuthStateChange((event: AuthChangeEvent, session: Session | null) => {
    console.log("event emitted", event);

    const currentUser: AuthUser | null = session?.user ?? null;

    if (currentUser) {
      user.value = currentUser;

      if (profile.value?.id !== currentUser.id) {
        setTimeout(async () => {
          const userProfile = await fetchProfile(currentUser.id);
          profile.value = userProfile;

          useAuthStore().storeUser(profile.value);
        }, 0);
      }

      loading.value = false;
    }
  });
};

export function useAuth(): AuthComposable {
  initUser();

  const isAuthenticated = computed(() => !!user.value);

  const login = async (email: string, pwd: string) => {
    loading.value = true;
    try {
      await sleep(1000);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pwd,
      });

      if (error) {
        console.log("error", error.message, error)

        return { success: false as const, error: formatAuthError(error) };
      }

      return { success: true as const, user: data.user };
    } catch (e) {
      return {
        success: false as const,
        error: formatAuthError(e),
      };
    } finally {
      loading.value = false;
    }
  };

  const register = async ({
    firstname,
    lastname,
    email,
    password,
  }: RegisterPayload): Promise<AuthRegisterResponse> => {
    loading.value = true;
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { firstname, lastname },
        },
      });

      if (error) {
        return { success: false, error: formatAuthError(error) };
      }

      if (data.user?.identities?.length === 0) {
        return { success: false, error: getAuthErrorMessage("user_already_exists") };
      }

      if (!data.session || !data.user) {
        return { success: true, needsConfirmation: true };
      }

      const newProfile = await upsertProfile({ id: data.user.id, email, firstname, lastname });

      if (newProfile) {
        profile.value = newProfile;
        useAuthStore().storeUser(newProfile);
      }

      return { success: true, needsConfirmation: false, user: data.user };
    } catch (e) {
      return { success: false, error: formatAuthError(e) };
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
    register,
    logout,
  };
}
