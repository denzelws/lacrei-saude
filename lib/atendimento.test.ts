import { getAtendimento, searchAtendimentos } from "@/lib/atendimento"
import { describe, expect, it } from "vitest"

describe("searchAtendimentos", () => {
  it("returns nothing for a blank query", () => {
    expect(searchAtendimentos("   ")).toEqual([])
  })

  it("matches title and summary without case or accents", () => {
    expect(searchAtendimentos("CUIDADO").map((item) => item.id)).toEqual(["acompanhamento"])
    expect(searchAtendimentos("orientacao").map((item) => item.id)).toEqual(["orientacao"])
  })

  it("does not add fields beyond the atendimento model", () => {
    const [item] = searchAtendimentos("escuta")
    expect(Object.keys(item).sort()).toEqual(["id", "summary", "title"])
  })
})

describe("getAtendimento", () => {
  it("returns null when the id is unknown", () => {
    expect(getAtendimento("nao-existe")).toBeNull()
  })
})
