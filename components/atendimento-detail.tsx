"use client"

import { Inset } from "@/components/global-styles"
import type { Atendimento } from "@/lib/atendimento"
import { getDetailContent } from "@/lib/atendimento-detail-content"
import { color, solidControl } from "@/lib/tokens"
import notFoundIllustration from "@/public/assets/illustrations/illustration-not-found.png"
import Image from "next/image"
import Link from "next/link"
import styled from "styled-components"

const Kicker = styled.p`
  color: ${color.accent};
  font-size: 16px;
  font-weight: 700;
  line-height: 1.5;
`

const Title = styled.h1`
  margin-top: 8px;
  color: ${color.accent};
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;

  @media (min-width: 1024px) {
    font-size: 48px;
  }
`

const Summary = styled.p`
  max-width: 720px;
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.5;
`

const Introduction = styled.p`
  max-width: 720px;
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.5;
`

const Section = styled.section`
  max-width: 720px;
  margin-top: 32px;

  @media (max-width: 1023px) {
    margin-top: 24px;
  }
`

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;

  @media (min-width: 1024px) {
    font-size: 32px;
  }
`

const SectionCopy = styled.p`
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.5;
`

const Back = styled(Link)`
  ${solidControl}
  margin-top: 32px;

  @media (max-width: 1023px) {
    margin-top: 24px;
  }
`

export function AtendimentoDetail({ atendimento }: { atendimento: Atendimento }) {
  const detail = getDetailContent(atendimento.id)

  return (
    <Inset>
      <article>
        <Kicker>Modalidade de atendimento</Kicker>
        <Title>{atendimento.title}</Title>
        <Summary>{atendimento.summary}</Summary>
        {detail ? (
          <>
            <Introduction>{detail.introduction}</Introduction>
            {detail.sections.map((section) => (
              <Section key={section.heading}>
                <SectionTitle>{section.heading}</SectionTitle>
                {section.paragraphs.map((paragraph) => (
                  <SectionCopy key={paragraph}>{paragraph}</SectionCopy>
                ))}
              </Section>
            ))}
          </>
        ) : null}
        <Back href="/">Voltar ao início</Back>
      </article>
    </Inset>
  )
}

const MissingTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  line-height: 1.2;
`

export function MissingAtendimento() {
  return (
    <Inset>
      <MissingTitle>Atendimento não encontrado</MissingTitle>
      <Summary>Esse atendimento não existe. Volte ao início para fazer outra busca.</Summary>
      <Back href="/">Voltar ao início</Back>
    </Inset>
  )
}

const NotFoundPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 598px;
  margin-inline: auto;
  text-align: center;
`

const NotFoundTitle = styled.h1`
  color: ${color.text};
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
`

const NotFoundFigure = styled.div`
  width: 100%;
  margin-top: 24px;

  img {
    width: 100%;
    height: auto;
  }
`

const HomeLink = styled(Link)`
  ${solidControl}
  margin-top: 32px;
`

export function NotFoundContent() {
  return (
    <Inset>
      <NotFoundPanel>
        <NotFoundTitle>Não encontramos o que você procura.</NotFoundTitle>
        <NotFoundFigure>
          <Image
            src={notFoundIllustration}
            alt="Três pessoas de jaleco verde procurando, uma com lupa e outra com prancheta, entre pontos de interrogação."
            sizes="(min-width: 1024px) 598px, 100vw"
          />
        </NotFoundFigure>
        <HomeLink href="/">Página inicial</HomeLink>
      </NotFoundPanel>
    </Inset>
  )
}
