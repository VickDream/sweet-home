/**
 * useLockBodyScroll.js — congela el scroll del documento mientras hay un
 * panel/drawer abierto, sin saltos de layout (compensa el ancho del scrollbar
 * en desktop y no rompe el `100svh` de iOS).
 */

import { useEffect } from 'react'

export function useLockBodyScroll(locked = true) {
  useEffect(() => {
    if (!locked) return undefined

    const { body, documentElement } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
    }
  }, [locked])
}

export default useLockBodyScroll
