import type { Ref } from "vue"
import type { User as AuthUser } from "@supabase/supabase-js"

export type User = {
    id: string
    firstname: string
    lastname: string
    email: string

    countryCallingCode?: string | null
    phoneNumber?: number | null
    image_url?: string
}

export type AuthLoginResponse =
  | { success: true; user: AuthUser }
  | { success: false; error: string }

export type RegisterPayload = {
  firstname: string
  lastname: string
  email: string
  password: string
}

export type AuthRegisterResponse =
  | { success: true; needsConfirmation: true }
  | { success: true; needsConfirmation: false; user: AuthUser }
  | { success: false; error: string }

export type AuthErrorKey =
  | "invalid_credentials"
  | "user_already_exists"
  | "weak_password"
  | "invalid_email"
  | "rate_limit"
  | "network"
  | "unknown"

export type AuthMessage = "Invalid login credentials" | "missing email or phone" | any

export type AuthComposable = {
    user: Ref<AuthUser | null>
    profile: Ref<User | null>
    isLoading: Ref<boolean>,
    isAuthenticated: Ref<boolean>,

    // login: (email: string, pwd: string) => Promise<void>
    login: (email: string, pwd: string) => Promise<AuthLoginResponse>
    register: (payload: RegisterPayload) => Promise<AuthRegisterResponse>
    logout: () => void
}
