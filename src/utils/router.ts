import type { Router } from "vue-router"

export const redirectToUrl = (href: string, router: Router): void => {
  router.push(href)
}

export const reloadCurrentWindow = () : void => {
  location.reload()
}
