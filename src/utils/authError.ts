import type { AuthErrorKey } from "../types"

const AUTH_ERROR_MESSAGES: Record<AuthErrorKey, string> = {
  invalid_credentials: "E-mail ou mot de passe incorrect, veuillez réessayer.",
  user_already_exists: "Un compte existe déjà avec cette adresse e-mail.",
  weak_password: "Mot de passe trop faible : 6 caractères minimum.",
  invalid_email: "Cette adresse e-mail n’est pas valide.",
  rate_limit: "Trop de tentatives. Patientez quelques minutes avant de réessayer.",
  network: "Connexion impossible. Vérifiez votre connexion internet.",
  unknown: "Une erreur est survenue. Réessayez plus tard.",
}

const ERROR_CODES: Partial<Record<string, AuthErrorKey>> = {
  invalid_credentials: "invalid_credentials",
  user_already_exists: "user_already_exists",
  email_exists: "user_already_exists",
  weak_password: "weak_password",
  email_address_invalid: "invalid_email",
  validation_failed: "invalid_email",
  over_request_rate_limit: "rate_limit",
  over_email_send_rate_limit: "rate_limit",
}

const resolveKey = (error: unknown): AuthErrorKey => {
  if (error instanceof Error) {
    if (error.name === "AuthRetryableFetchError") return "network"

    const code = (error as { code?: string }).code
    if (code && ERROR_CODES[code]) return ERROR_CODES[code]

    if (error.message === "Invalid login credentials") return "invalid_credentials"
    if (error.message === "User already registered") return "user_already_exists"
  }

  return "unknown"
}

export const getAuthErrorMessage = (key: AuthErrorKey): string => AUTH_ERROR_MESSAGES[key]

export const formatAuthError = (error: unknown): string =>
  AUTH_ERROR_MESSAGES[resolveKey(error)]
