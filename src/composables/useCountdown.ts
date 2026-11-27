import { computed, onMounted, onUnmounted, ref } from 'vue'

// Pure function → easy to unit test
export function formatCountdown(secondsLeft: number): string {
  if (secondsLeft <= 0) return 'Started'
  const minutes = Math.ceil(secondsLeft / 60)
  if (minutes < 60) return `${minutes}min`
  return `${Math.floor(minutes / 60)}h ${minutes % 60}min`
}

/**
 * Reactive countdown label ("6min", "1h 30min", "Started") for a Unix post time in seconds.
 * Takes a getter so it follows the currently selected race.
 */
export function useCountdown(getPostTime: () => number | undefined) {
  const now = ref(Date.now())
  let timer: ReturnType<typeof setInterval> | undefined

  onMounted(() => {
    timer = setInterval(() => (now.value = Date.now()), 1000)
  })
  onUnmounted(() => clearInterval(timer))

  const label = computed(() => {
    const postTime = getPostTime()
    if (!postTime) return ''
    // post_time is in seconds, Date.now() in milliseconds
    return formatCountdown(Math.floor((postTime * 1000 - now.value) / 1000))
  })

  return { label }
}