import { GlobalStyles, Main, Shell } from "@/components/global-styles"
import { RouteFocus } from "@/components/route-focus"
import { SkipLink } from "@/components/skip-link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import StyledComponentsRegistry from "@/components/styled-components-registry"
import type { Metadata } from "next"
import { Nunito } from "next/font/google"
import type { ReactNode } from "react"

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Lacrei Saúde",
    template: "%s | Lacrei Saúde",
  },
  description: "Acolhimento e busca de atendimentos na Lacrei Saúde.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={nunito.className}>
        <StyledComponentsRegistry>
          <GlobalStyles />
          <Shell>
            <SkipLink />
            <SiteHeader />
            <RouteFocus />
            <Main id="conteudo" tabIndex={-1}>
              {children}
            </Main>
            <SiteFooter />
          </Shell>
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
