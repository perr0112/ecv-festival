import type { Router } from "vue-router"

export const redirectToUrl = async(
  href: string,
  router: Router,
  callback?: () => void,
): Promise<void> => {
  await router.push(href)

  callback?.()
}

export const reloadCurrentWindow = () : void => {
  location.reload()
}
