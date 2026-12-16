import { RouteFocus } from "@/components/route-focus"
import { render } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

const pathname = vi.hoisted(() => ({ current: "/" }))

vi.mock("next/navigation", () => ({
  usePathname: () => pathname.current,
}))

describe("RouteFocus", () => {
  it("focuses the main heading after a client navigation", () => {
    document.body.innerHTML = '<main id="conteudo"><h1>Início</h1></main>'
    const view = render(<RouteFocus />)
    expect(document.activeElement).not.toBe(document.querySelector("h1"))

    document.querySelector("h1")!.textContent = "Escuta inicial"
    pathname.current = "/atendimento/escuta-inicial"
    view.rerender(<RouteFocus />)

    expect(document.activeElement).toBe(document.querySelector("h1"))
    expect(document.activeElement).toHaveAttribute("tabindex", "-1")
  })
})