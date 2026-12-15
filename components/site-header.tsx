"use client"

import { ExternalLinkIcon, QuestionIcon } from "@/components/icons"
import { Inset } from "@/components/global-styles"
import { helpHref } from "@/lib/links"
import { color } from "@/lib/tokens"
import logo from "@/public/assets/brand/logo.png"
import logoMobile from "@/public/assets/brand/logo-mobile.png"
import Image from "next/image"
import Link from "next/link"
import styled from "styled-components"

const Bar = styled.header`
  display: flex;
  align-items: center;
  height: 72px;
  background: linear-gradient(180deg, ${color.headerStart} 31.04%, ${color.background} 100%);

  @media (min-width: 1024px) {
    height: 96px;
  }
`

const Row = styled(Inset)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  color: ${color.accent};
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

const Help = styled.a`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 16px;
  color: ${color.accent};
  text-decoration: none;
`

const HelpLabel = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;

  @media (min-width: 1024px) {
    position: static;
    width: auto;
    height: 40px;
    margin: 0;
    overflow: visible;
    clip: auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 16px;
    border: 1px solid ${color.accent};
    border-radius: 8px;
    background: ${color.background};
    font-size: 16px;
    font-weight: 700;
    line-height: 1.5;
  }
`

const Question = styled(QuestionIcon)`
  display: block;

  @media (min-width: 1024px) {
    display: none;
  }
`

export function SiteHeader() {
  return (
    <Bar>
      <Row>
        <Brand href="/" aria-label="Lacrei Saúde">
          <DesktopLogo src={logo} alt="" priority />
          <MobileLogo src={logoMobile} alt="" />
        </Brand>
        <Help href={helpHref} target="_blank" rel="noopener noreferrer">
          <HelpLabel>Ajuda</HelpLabel>
          <Question />
          <ExternalLinkIcon />
          <span className="sr-only">, abre em uma nova aba</span>
        </Help>
      </Row>
    </Bar>
  )
}
