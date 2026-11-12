const pad = (n: number) => String(n).padStart(2, "0")

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1)

const fullDateFormatter = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
})

const monthFormatter = new Intl.DateTimeFormat("fr-FR", { year: "numeric" })

const hourFormatter = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
})

export function toDateKey(date: string | Date): string {
  const d = new Date(date)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function fromDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number)
  return new Date(y, m - 1, d)
}

/** 2027-06-18 -> Vendredi 18 juin */
export function formatFullDateFr(key: string): string {
  return capitalize(fullDateFormatter.format(fromDateKey(key)))
}

/** 2027-06-18 -> 18 */
export function getDayFromKey(key: string): string {
  return String(fromDateKey(key).getDate())
}

/** 2027-06-18 -> juin */
export function getYearFromKey(key: string): string {
  return monthFormatter.format(fromDateKey(key))
}

/** 2027-06-18T10:00:00+00:00 -> 10:00 */
export function formatHour(date: string | Date): string {
  return hourFormatter.format(new Date(date))
}
