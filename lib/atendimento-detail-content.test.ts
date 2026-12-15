import { atendimentos } from "@/lib/atendimento"
import { getDetailContent } from "@/lib/atendimento-detail-content"
import { describe, expect, it } from "vitest"

describe("getDetailContent", () => {
  it("returns distinct copy for each listed atendimento", () => {
    const introductions = atendimentos.map((item) => getDetailContent(item.id)?.introduction)
    expect(introductions.every(Boolean)).toBe(true)
    expect(new Set(introductions).size).toBe(atendimentos.length)
  })

  it("returns null for an unknown id", () => {
    expect(getDetailContent("nao-existe")).toBeNull()
  })
})
