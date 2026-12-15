import { GlobalStyles, Main, Shell } from "@/components/global-styles"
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
            <a className="skip-link" href="#conteudo">
              Ir para o conteúdo
            </a>
            <SiteHeader />
            <Main id="conteudo">{children}</Main>
            <SiteFooter />
          </Shell>
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
