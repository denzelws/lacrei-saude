import { loadSearchResults, shouldReadOverNetwork } from "@/lib/load-atendimentos"
import { afterEach, describe, expect, it, vi } from "vitest"

describe("shouldReadOverNetwork", () => {
  it("keeps production on the shared module", () => {
    expect(shouldReadOverNetwork("production", true)).toBe(false)
    expect(shouldReadOverNetwork("production", false)).toBe(false)
  })

  it("uses the network in the browser during development and in tests", () => {
    expect(shouldReadOverNetwork("development", true)).toBe(true)
    expect(shouldReadOverNetwork("development", false)).toBe(false)
    expect(shouldReadOverNetwork("test", false)).toBe(true)
  })
})

describe("loadSearchResults", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it("reads the shared module and does not fetch outside development", async () => {
    vi.stubEnv("NODE_ENV", "production")
    const fetchSpy = vi.spyOn(globalThis, "fetch")

    const results = await loadSearchResults("cuidado")

    expect(results.map((item) => item.id)).toEqual(["acompanhamento"])
    expect(fetchSpy).not.toHaveBeenCalled()
  })
})
