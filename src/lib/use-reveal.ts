import { useCallback } from 'react'

/** Marca el elemento con `is-visible` cuando entra en pantalla, para animar su aparición. */
export function useReveal<T extends HTMLElement>() {
  return useCallback((node: T | null) => {
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible')
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        node.classList.add('is-visible')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
}
