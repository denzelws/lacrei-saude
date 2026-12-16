"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

export function RouteFocus() {
  const pathname = usePathname()
  const skipInitial = useRef(true)

  useEffect(() => {
    if (skipInitial.current) {
      skipInitial.current = false
      return
    }

    const heading = document.querySelector<HTMLElement>("#conteudo h1")
    if (!heading || document.activeElement === heading) return
    heading.tabIndex = -1
    heading.focus()
  }, [pathname])

  return null
}
