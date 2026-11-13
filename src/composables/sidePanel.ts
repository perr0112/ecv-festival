import { ref } from "vue"
import { useRoute, useRouter, type RouteLocationRaw } from "vue-router"

export function useSidePanel(queryKey: string) {
  const route = useRoute()
  const router = useRouter()

  const isOpen = ref(false)
  let pendingRoute: RouteLocationRaw | null = null

  const open = () => {
    isOpen.value = true
  }

  const close = () => {
    isOpen.value = false
  }

  const closeThenNavigate = (to: RouteLocationRaw) => {
    pendingRoute = to
    close()
  }

  const navigateToPendingRoute = () => {
    const to = pendingRoute
    pendingRoute = null

    if (to) router.push(to)
  }

  const removeQueryKey = () => {
    if (!route.query[queryKey]) return

    const query = { ...route.query }
    delete query[queryKey]

    router.replace({ query })
  }

  const handleClosed = () => {
    if (pendingRoute) navigateToPendingRoute()
    else removeQueryKey()
  }

  return { isOpen, open, close, closeThenNavigate, handleClosed }
}
