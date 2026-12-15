"use client"

import { ArrowUpIcon } from "@/components/icons"
import { Inset } from "@/components/global-styles"
import { footerLinks } from "@/lib/links"
import { color, solidControl } from "@/lib/tokens"
import logo from "@/public/assets/brand/logo.png"
import logoMobile from "@/public/assets/brand/logo-mobile.png"
import Image from "next/image"
import Link from "next/link"
import styled from "styled-components"

const Bar = styled.footer`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding-top: 1px;
  padding-bottom: 24px;
  background: ${color.background};
`

const Top = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
  }
`

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  text-decoration: none;
`

const DesktopLogo = styled(Image)`
  display: none;
  height: 48px;
  width: auto;

  @media (min-width: 1024px) {
    display: block;
  }
`

const MobileLogo = styled(Image)`
  display: block;
  height: 32px;
  width: auto;

  @media (min-width: 1024px) {
    display: none;
  }
`

const Links = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: 1024px) {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 24px;
  }

  a {
    color: ${color.accent};
    font-size: 16px;
    line-height: 1.5;
    text-decoration: none;
  }
`

const ToTop = styled.button`
  ${solidControl}
  width: 48px;
  flex: 0 0 48px;
  padding: 0;
`

const Cnpj = styled.p`
  font-size: 14px;
  line-height: 1.5;
`

function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function SiteFooter() {
  return (
    <Bar>
      <Inset>
        <Top>
        <Brand href="/" aria-label="Lacrei Saúde">
          <DesktopLogo src={logo} alt="" />
          <MobileLogo src={logoMobile} alt="" />
        </Brand>
        <nav aria-label="Institucional">
          <Links>
            {footerLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                  <span className="sr-only">, abre em uma nova aba</span>
                </a>
              </li>
            ))}
          </Links>
        </nav>
        <ToTop
          type="button"
          aria-label="Voltar ao topo"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
          }}
        >
          <ArrowUpIcon />
        </ToTop>
        </Top>
      </Inset>
      <Inset>
        <Cnpj>CNPJ 51.265.351/0001-65</Cnpj>
      </Inset>
    </Bar>
  )
}
