/**
 * Composable for animated counters
 */
export function useCounter(target: number, duration = 2000) {
  const count = ref(0)
  const isRunning = ref(false)

  function start() {
    if (isRunning.value) return
    isRunning.value = true
    const start = performance.now()
    const step = (timestamp: number) => {
      const elapsed = timestamp - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      count.value = Math.round(eased * target)
      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        count.value = target
        isRunning.value = false
      }
    }
    requestAnimationFrame(step)
  }

  return { count, start }
}
