import { SiteHeader } from "@/components/site-header"
import { helpHref } from "@/lib/links"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

describe("SiteHeader", () => {
  it("links the brand home and opens Ajuda outside the page", () => {
    render(<SiteHeader />)

    expect(screen.getByRole("link", { name: "Lacrei Saúde" })).toHaveAttribute("href", "/")
    const help = screen.getByRole("link", { name: /Ajuda/ })
    expect(help).toHaveAttribute("href", helpHref)
    expect(help).toHaveAttribute("target", "_blank")
  })
})
