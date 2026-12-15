import { describe, expect, it } from "vitest"

describe("atendimento handlers", () => {
  it("returns the shared records for a query", async () => {
    const response = await fetch("http://localhost:3000/api/atendimentos?q=para")
    expect(response.ok).toBe(true)
    const body = (await response.json()) as Array<Record<string, string>>
    expect(body.every((item) => Object.keys(item).sort().join() === "id,summary,title")).toBe(true)
    expect(body.map((item) => item.id).sort()).toEqual([
      "acompanhamento",
      "escuta-inicial",
      "orientacao",
    ])
  })

  it("returns one record by id and 404 when it is missing", async () => {
    const found = await fetch("http://localhost:3000/api/atendimentos/escuta-inicial")
    expect(found.status).toBe(200)
    const missing = await fetch("http://localhost:3000/api/atendimentos/nao-existe")
    expect(missing.status).toBe(404)
  })
})
