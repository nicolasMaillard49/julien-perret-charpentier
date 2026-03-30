/**
 * Composable for scroll-triggered reveal animations
 * Uses IntersectionObserver for performance
 */
export function useScrollReveal() {
  if (import.meta.server) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  )

  function observe(el: Element | null) {
    if (el) observer.observe(el)
  }

  onUnmounted(() => observer.disconnect())

  return { observe }
}
