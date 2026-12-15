import { AtendimentoDetail, MissingAtendimento, NotFoundContent } from "@/components/atendimento-detail"
import { getAtendimento } from "@/lib/atendimento"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

describe("AtendimentoDetail", () => {
  it("links back to the home page", () => {
    const atendimento = getAtendimento("escuta-inicial")
    if (!atendimento) throw new Error("missing fixture")
    render(<AtendimentoDetail atendimento={atendimento} />)

    expect(screen.getByRole("heading", { name: "Escuta inicial" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/")
  })
})

describe("MissingAtendimento", () => {
  it("keeps the person on a recovery link instead of a separate route", () => {
    render(<MissingAtendimento />)

    expect(screen.getByRole("heading", { name: "Atendimento não encontrado" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/")
    expect(screen.queryByRole("link", { name: "Página inicial" })).not.toBeInTheDocument()
  })
})

describe("NotFoundContent", () => {
  it("offers the home page for an unknown address", () => {
    render(<NotFoundContent />)

    expect(screen.getByRole("heading", { name: "Não encontramos o que você procura." })).toBeInTheDocument()
    expect(screen.getByRole("img", { name: /Três pessoas de jaleco verde/ })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Página inicial" })).toHaveAttribute("href", "/")
    expect(screen.queryByRole("link", { name: "Voltar ao início" })).not.toBeInTheDocument()
  })
})
