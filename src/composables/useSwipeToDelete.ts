import { ref } from 'vue'

const ACTION_WIDTH = 80

/** Horizontal swipe-to-reveal-delete gesture via pointer events (no extra deps). */
export function useSwipeToDelete(threshold = ACTION_WIDTH / 2) {
  const translateX = ref(0)
  const isDragging = ref(false)
  const isOpen = ref(false)
  let startX = 0
  let startTranslate = 0

  function onPointerDown(event: PointerEvent): void {
    isDragging.value = true
    startX = event.clientX
    startTranslate = translateX.value
    ;(event.currentTarget as HTMLElement)?.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent): void {
    if (!isDragging.value) return
    const delta = event.clientX - startX
    translateX.value = Math.min(0, Math.max(startTranslate + delta, -ACTION_WIDTH))
  }

  function onPointerUp(): void {
    if (!isDragging.value) return
    isDragging.value = false
    const shouldOpen = translateX.value < -threshold
    translateX.value = shouldOpen ? -ACTION_WIDTH : 0
    isOpen.value = shouldOpen
  }

  function close(): void {
    translateX.value = 0
    isOpen.value = false
  }

  return { translateX, isOpen, onPointerDown, onPointerMove, onPointerUp, close }
}
