import { cleanup } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import type { ReactNode } from "react"
import { afterAll, afterEach, beforeAll, vi } from "vitest"
import { server } from "./mocks/node"

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string
    children: ReactNode
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

vi.mock("next/image", () => ({
  default: (props: { src?: unknown; alt?: string }) => {
    const source = props.src
    const src =
      typeof source === "string"
        ? source
        : source && typeof source === "object" && "src" in source
          ? String((source as { src: unknown }).src)
          : ""
    return <img alt={props.alt ?? ""} src={src} /> // eslint-disable-line @next/next/no-img-element -- test double for next/image
  },
}))

beforeAll(() => {
  server.listen({ onUnhandledFrame: "error" })
})

afterEach(() => {
  cleanup()
  server.resetHandlers()
})

afterAll(() => {
  server.close()
})
