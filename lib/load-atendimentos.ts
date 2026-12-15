import { searchAtendimentos, type Atendimento } from "@/lib/atendimento"

export function shouldReadOverNetwork(nodeEnv: string | undefined, hasWindow: boolean): boolean {
  if (nodeEnv === "test") return true
  return nodeEnv === "development" && hasWindow
}

let mockingReady: Promise<void> | null = null

export function enableMocking(): Promise<void> {
  if (process.env.NODE_ENV !== "development" || typeof window === "undefined") {
    return Promise.resolve()
  }

  if (!mockingReady) {
    mockingReady = import("@/mocks/browser").then(({ worker }) =>
      worker.start({ onUnhandledFrame: "bypass" }).then(() => undefined),
    )
  }

  return mockingReady
}

function isAtendimento(value: unknown): value is Atendimento {
  if (!value || typeof value !== "object") return false
  const record = value as Record<string, unknown>
  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.summary === "string"
  )
}

export async function loadSearchResults(query: string): Promise<Atendimento[]> {
  if (!shouldReadOverNetwork(process.env.NODE_ENV, typeof window !== "undefined")) {
    return searchAtendimentos(query)
  }

  await enableMocking()

  const url = new URL("/api/atendimentos", window.location.origin)
  url.searchParams.set("q", query)
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Search request failed")
  }

  const payload: unknown = await response.json()
  if (!Array.isArray(payload) || !payload.every(isAtendimento)) {
    throw new Error("Search payload is invalid")
  }

  return payload.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
  }))
}
