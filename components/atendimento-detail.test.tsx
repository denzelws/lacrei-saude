import { AtendimentoDetail, MissingAtendimento, NotFoundContent } from "@/components/atendimento-detail"
import { atendimentos, getAtendimento } from "@/lib/atendimento"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

const ownHeading = {
  "escuta-inicial": "O que pode ser compartilhado",
  acompanhamento: "Continuidade do cuidado",
  orientacao: "Possíveis próximos passos",
} as const

describe("AtendimentoDetail", () => {
  it("links back to the home page", () => {
    const atendimento = getAtendimento("escuta-inicial")
    if (!atendimento) throw new Error("missing fixture")
    render(<AtendimentoDetail atendimento={atendimento} />)

    expect(screen.getByRole("heading", { name: "Escuta inicial" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/")
  })

  it("gives each modality its own sections", () => {
    for (const atendimento of atendimentos) {
      const { unmount } = render(<AtendimentoDetail atendimento={atendimento} />)
      expect(screen.getByText("Modalidade de atendimento")).toBeInTheDocument()
      expect(screen.getByRole("heading", { level: 1, name: atendimento.title })).toBeInTheDocument()
      expect(screen.getByText(atendimento.summary)).toBeInTheDocument()
      expect(
        screen.getByRole("heading", { name: ownHeading[atendimento.id as keyof typeof ownHeading] }),
      ).toBeInTheDocument()
      for (const [id, heading] of Object.entries(ownHeading)) {
        if (id === atendimento.id) continue
        expect(screen.queryByRole("heading", { name: heading })).not.toBeInTheDocument()
      }
      unmount()
    }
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
