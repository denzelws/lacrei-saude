import { SkipLink } from "@/components/skip-link"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

describe("SkipLink", () => {
  it("moves focus to the main heading", async () => {
    const user = userEvent.setup()
    document.body.innerHTML = '<main id="conteudo"><h1>Olá</h1></main>'
    render(<SkipLink />)

    await user.click(screen.getByRole("link", { name: "Ir para o conteúdo" }))

    expect(document.activeElement).toHaveTextContent("Olá")
    expect(document.activeElement).toHaveAttribute("tabindex", "-1")
    expect(window.location.hash).toBe("#conteudo")
  })
})
