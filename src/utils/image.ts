const preloadImage = (src: string): Promise<void> =>
  new Promise((resolve) => {
    const img = new Image()

    // Une image en erreur ne doit pas bloquer l'affichage de la page
    img.onload = img.onerror = () => resolve()
    img.src = src
  })

/**
 * Preload (download + cache) a list of images
 * Resolves when every image is ok or after time in ms
 */
export async function preloadImages(
  sources: (string | null | undefined)[],
  timeout = 4000,
): Promise<void> {
  const unique = [...new Set(sources.filter((src): src is string => !!src))]

  if (!unique.length) return

  await Promise.race([
    Promise.all(unique.map(preloadImage)),
    new Promise((resolve) => setTimeout(resolve, timeout)),
  ])
}

// TEMPORAIRE parce que l'hébergeur des images (picsum) est en panne
// affichage de photos randoms à la place, juste pour avoir du contenu
const UNSPLASH_EVENT_PHOTOS = [
  "1470229722913-7c0e2dbbafd3",
  "1501281668745-f7f57925c3b4",
  "1459749411175-04bf5292ceea",
  "1493225457124-a3eb161ffa5f",
  "1514525253161-7a46d19cd819",
  "1506157786151-b8491531f063",
  "1533174072545-7a4b6ad7a6c3",
  "1516450360452-9312f5e86fc7",
  "1540039155733-5bb30b53aa14",
  "1429962714451-bb934ecdc4ec",
  "1524368535928-5b5e00ddc76b",
  "1492684223066-81342ee5ff30",
]

export const getRandomEventImage = (id: string | number, width = 800): string => {
  const seed = String(id).split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const photo = UNSPLASH_EVENT_PHOTOS[seed % UNSPLASH_EVENT_PHOTOS.length]

  return `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=${width}&q=80`
}
