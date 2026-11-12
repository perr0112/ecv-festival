const preloadImage = (src: string): Promise<void> =>
  new Promise((resolve) => {
    const img = new Image()

    // Une image en erreur ne doit pas bloquer l'affichage de la page
    img.onload = img.onerror = () => resolve()
    img.src = src
  })

/**
 * Preload (download + cache) a list of images.
 * Resolves when every image is settled, or after `timeout` ms
 * so that a slow / unreachable host never blocks the navigation.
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
