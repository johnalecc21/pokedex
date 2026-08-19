import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

/** Calls `onIntersect` whenever the returned `sentinel` element enters the viewport. */
export function useInfiniteScroll(onIntersect: () => void): { sentinel: Ref<Element | null> } {
  const sentinel = ref<Element | null>(null)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) onIntersect()
      },
      { rootMargin: '200px' },
    )
    if (sentinel.value) observer.observe(sentinel.value)
  })

  watch(sentinel, (el, previousEl) => {
    if (previousEl && observer) observer.unobserve(previousEl)
    if (el && observer) observer.observe(el)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { sentinel }
}
