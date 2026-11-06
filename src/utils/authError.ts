import type { AuthErrorKey } from "../types"

const AUTH_ERROR_MESSAGES: Record<AuthErrorKey, string> = {
  invalid_credentials: "E-mail ou mot de passe incorrect, veuillez réessayer.",
  network: "Connexion impossible. Vérifiez votre connexion internet.",
  unknown: "Une erreur est survenue. Réessayez plus tard.",
}

const resolveKey = (error: unknown): AuthErrorKey => {
  if (error instanceof Error) {
    if (error.name === "AuthRetryableFetchError") return "network"
    if ((error as { code?: string }).code === "invalid_credentials") return "invalid_credentials"
    if (error.message === "Invalid login credentials") return "invalid_credentials"
  }

  return "unknown"
}

export const formatAuthError = (error: unknown): string =>
  AUTH_ERROR_MESSAGES[resolveKey(error)]
