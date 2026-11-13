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

  const handleClosed = () => {
    if (pendingRoute) {
      const to = pendingRoute
      pendingRoute = null
      router.push(to)
      return
    }

    if (route.query[queryKey]) {
      const { [queryKey]: _removed, ...query } = route.query
      router.replace({ query })
    }
  }

  return { isOpen, open, close, closeThenNavigate, handleClosed }
}
