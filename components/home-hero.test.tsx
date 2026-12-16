import { HomeHero } from "@/components/home-hero"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"

const placeholderMobile = "Ex.: escuta ou orientação"
const placeholderDesktop = "O que você procura? Ex.: escuta ou orientação"

function mockViewport(desktop: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(min-width: 1024px)" ? desktop : false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  }))
}

async function renderSearch(desktop: boolean) {
  mockViewport(desktop)
  const user = userEvent.setup()
  render(<HomeHero />)
  const field = screen.getByRole("combobox", { name: "Buscar atendimento" })
  await waitFor(() =>
    expect(field).toHaveAttribute("placeholder", desktop ? placeholderDesktop : placeholderMobile),
  )
  expect(
    screen.getByText(
      "Conheça as modalidades de atendimento disponíveis e encontre informações sobre cada uma.",
    ),
  ).toBeInTheDocument()
  return { user, field }
}

describe("HomeHero", () => {
  it("shows matches on the same page", async () => {
    const user = userEvent.setup()
    render(<HomeHero />)

    await user.type(screen.getByRole("combobox", { name: "Buscar atendimento" }), "cuidado")
    await user.click(screen.getByRole("button", { name: "Pesquisar" }))

    expect(await screen.findByRole("heading", { name: "Resultados" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /Acompanhamento/ })).toHaveAttribute(
      "href",
      "/atendimento/acompanhamento",
    )
    expect(screen.queryByRole("link", { name: /Escuta inicial/ })).not.toBeInTheDocument()
  })

  it("stays on the page when the search is empty", async () => {
    const user = userEvent.setup()
    render(<HomeHero />)

    await user.click(screen.getByRole("combobox", { name: "Buscar atendimento" }))
    await user.click(screen.getByRole("button", { name: "Pesquisar" }))

    expect(screen.getByRole("heading", { name: "Digite um termo para buscar" })).toBeInTheDocument()
    expect(screen.getByRole("status")).toHaveTextContent("Digite um termo para buscar")
    expect(screen.queryByRole("heading", { name: "Resultados" })).not.toBeInTheDocument()
  })

  it("explains a query with no matches", async () => {
    const user = userEvent.setup()
    render(<HomeHero />)

    await user.type(screen.getByRole("combobox", { name: "Buscar atendimento" }), "plantao")
    await user.click(screen.getByRole("button", { name: "Pesquisar" }))

    expect(await screen.findByRole("heading", { name: "Nenhum atendimento encontrado" })).toBeInTheDocument()
    expect(screen.getByRole("status")).toHaveTextContent("Nenhum atendimento encontrado")
  })

  it("offers a suggestion that opens the atendimento", async () => {
    const user = userEvent.setup()
    render(<HomeHero />)

    await user.type(screen.getByRole("combobox", { name: "Buscar atendimento" }), "cuidado")

    const option = await screen.findByRole("option", { name: "Acompanhamento" })
    expect(option).toHaveAttribute("href", "/atendimento/acompanhamento")
    expect(screen.queryByRole("option", { name: "Escuta inicial" })).not.toBeInTheDocument()
  })

  it("marks the suggestion selected from the keyboard", async () => {
    const user = userEvent.setup()
    render(<HomeHero />)

    await user.type(screen.getByRole("combobox", { name: "Buscar atendimento" }), "para")
    await user.keyboard("{ArrowDown}")

    expect(screen.getByRole("option", { name: "Escuta inicial" })).toHaveAttribute("aria-selected", "true")
  })

  it("says when the typed query has no suggestion", async () => {
    const user = userEvent.setup()
    render(<HomeHero />)

    await user.type(screen.getByRole("combobox", { name: "Buscar atendimento" }), "plantao")

    expect(screen.getByRole("status")).toHaveTextContent("Nenhum resultado")
  })
})

describe.each([
  ["desktop", true, "inline"],
  ["mobile", false, "overlay"],
] as const)("HomeHero search on %s", (mode, desktop, placement) => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("opens suggestions on focus", async () => {
    const { user, field } = await renderSearch(desktop)

    await user.type(field, "cuidado")
    await user.keyboard("{Escape}")
    field.blur()
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument()

    await user.click(field)

    const list = await screen.findByRole("listbox")
    expect(list).toHaveAttribute("data-placement", placement)
    expect(screen.getByRole("option", { name: "Acompanhamento" })).toBeInTheDocument()
  })

  it("shows suggestions while typing", async () => {
    const { user, field } = await renderSearch(desktop)

    await user.type(field, "para")

    expect(await screen.findByRole("listbox")).toHaveAttribute("data-placement", placement)
    expect(screen.getByRole("option", { name: "Escuta inicial" })).toBeInTheDocument()
    expect(screen.getByRole("option", { name: "Acompanhamento" })).toBeInTheDocument()
    expect(screen.getByRole("option", { name: "Orientação" })).toBeInTheDocument()
  })

  it("selects a suggestion from the keyboard", async () => {
    const { user, field } = await renderSearch(desktop)

    await user.type(field, "para")
    await user.keyboard("{ArrowDown}")

    expect(screen.getByRole("option", { name: "Escuta inicial" })).toHaveAttribute("aria-selected", "true")
  })

  it("submits on Enter", async () => {
    const { user, field } = await renderSearch(desktop)

    await user.type(field, "cuidado")
    await user.keyboard("{Enter}")

    expect(await screen.findByRole("heading", { name: "Resultados" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /Acompanhamento/ })).toHaveAttribute(
      "href",
      "/atendimento/acompanhamento",
    )
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
  })

  it("keeps the search button inside the field and in tab order", async () => {
    const { user, field } = await renderSearch(desktop)
    const button = screen.getByRole("button", { name: "Pesquisar" })

    expect(field.parentElement).toContainElement(button)
    expect(button).toBeEnabled()
    field.focus()
    await user.tab()

    expect(button).toHaveFocus()
  })

  it("submits from the button", async () => {
    const { user, field } = await renderSearch(desktop)

    await user.type(field, "cuidado")
    await user.click(screen.getByRole("button", { name: "Pesquisar" }))

    expect(await screen.findByRole("heading", { name: "Resultados" })).toBeInTheDocument()
  })

  it("keeps the selected suggestion in the pressed green", async () => {
    const { user, field } = await renderSearch(desktop)

    await user.type(field, "cuidado")
    await user.keyboard("{ArrowDown}")

    expect(screen.getByRole("option", { name: "Acompanhamento" })).toHaveStyle({
      backgroundColor: "#80CAB1",
    })
  })
})

describe("HomeHero desktop field border", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("uses a 2px accent border", async () => {
    await renderSearch(true)
    const css = [...document.querySelectorAll("style")].map((node) => node.textContent ?? "").join("\n")
    const desktopField = css.split("@media (min-width: 1024px)").slice(1).join("\n")
    expect(desktopField).toContain("border-width:2px")
    expect(desktopField).toContain("border-color:#018762")
    expect(desktopField).not.toContain("border-color:#131313")
  })
})

describe("HomeHero mobile icon", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("opens the keyboard and the overlay when the icon is tapped before the field", async () => {
    const { user, field } = await renderSearch(false)

    await user.type(field, "cuidado")
    await user.keyboard("{Escape}")
    field.blur()
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Pesquisar" }))

    expect(field).toHaveFocus()
    expect(await screen.findByRole("listbox")).toHaveAttribute("data-placement", "overlay")
    expect(screen.queryByRole("heading", { name: "Resultados" })).not.toBeInTheDocument()
  })

  it("submits when the icon is tapped with the field focused", async () => {
    const { user, field } = await renderSearch(false)

    await user.type(field, "cuidado")
    await user.click(screen.getByRole("button", { name: "Pesquisar" }))

    expect(await screen.findByRole("heading", { name: "Resultados" })).toBeInTheDocument()
  })
})
