const priceFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
})

/** 0 -> Gratuit, 35 -> 35 € */
export function formatPrice(price: number | null | undefined): string {
  if (!price) return "Gratuit"

  return priceFormatter.format(price)
}

/** 02:00:00 -> 2 h, 01:30:00 -> 1 h 30, 00:45:00 -> 45 min */
export function formatDuration(duration: string | null | undefined): string | null {
  if (!duration) return null

  const [hours = 0, minutes = 0] = duration.split(":").map(Number)

  if (!hours) return `${minutes} min`
  if (!minutes) return `${hours} h`

  return `${hours} h ${String(minutes).padStart(2, "0")}`
}
