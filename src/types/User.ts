import type { Ref } from "vue"
import type { User as AuthUser } from "@supabase/supabase-js"

export type User = {
    id: string
    firstname: string
    lastname: string
    email: string

    countryCallingCode?: string
    phoneNumber?: number
    imageUrl?: string
}

export type AuthComposable = {
    // user: Ref<User | null>,
    user: Ref<AuthUser | null>
    profile: Ref<User | null>
    loading: Ref<boolean>,
    isAuthenticated: Ref<boolean>,

    login: (email: string, pwd: string) => void
    logout: (email: string, pwd: string) => void
}
