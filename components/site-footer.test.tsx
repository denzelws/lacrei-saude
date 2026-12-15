import { SiteFooter } from "@/components/site-footer"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

describe("SiteFooter", () => {
  it("scrolls to the top without navigating", async () => {
    const scrollTo = vi.fn()
    window.scrollTo = scrollTo
    const user = userEvent.setup()
    render(<SiteFooter />)

    await user.click(screen.getByRole("button", { name: "Voltar ao topo" }))

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" })
    expect(screen.getByRole("link", { name: "Lacrei Saúde" })).toHaveAttribute("href", "/")
  })
})
