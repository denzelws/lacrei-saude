"use client"

import { SearchIcon } from "@/components/icons"
import { Inset } from "@/components/global-styles"
import { normalizeQuery, searchAtendimentos, type Atendimento } from "@/lib/atendimento"
import { loadSearchResults } from "@/lib/load-atendimentos"
import { color, searchShadow, solidControl } from "@/lib/tokens"
import illustrationMobile from "@/public/assets/illustrations/illustration-mobile.png"
import illustrationWeb from "@/public/assets/illustrations/illustration-web.png"
import Image from "next/image"
import Link from "next/link"
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react"
import styled from "styled-components"

const placeholderMobile = "Ex.: Médica trans ou médico gay"
const placeholderDesktop = "O que deseja encontrar? Ex.: Médica trans ou médico gay, em Santo Amaro"

const Hero = styled.section`
  display: flex;
  flex-direction: column;
`

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: left;

  @media (min-width: 1024px) {
    grid-column: 1;
    grid-row: 1;
    justify-content: center;
  }
`

const Title = styled.h1`
  color: ${color.accent};
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0;

  @media (min-width: 1024px) {
    font-size: 48px;
  }
`

const Support = styled.p`
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0;

  strong {
    font-weight: 700;
  }

  @media (min-width: 1024px) {
    font-size: 24px;
  }
`

const Break = styled.br`
  display: none;

  @media (min-width: 1024px) {
    display: inline;
  }
`

const WebIllustration = styled.div`
  display: none;
  position: relative;

  @media (min-width: 1024px) {
    display: block;
    grid-column: 2;
    grid-row: 1;
    height: 420px;
    overflow: hidden;
  }
`

const WebImage = styled(Image)`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`

const MobileIllustration = styled.div`
  margin-top: 32px;

  img {
    width: 100%;
    height: auto;
  }

  @media (min-width: 1024px) {
    display: none;
  }
`

const Search = styled.form`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;

  @media (min-width: 1024px) {
    grid-column: 1 / -1;
    grid-row: 2;
    margin-top: 32px;
    height: 64px;
    padding: 8px;
    border-radius: 32px;
  }
`

const FieldWrap = styled.div`
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
  height: 48px;
  gap: 8px;
  padding-left: 16px;
  border: 1px solid ${color.accent};
  border-radius: 8px;
  background: ${color.background};

  &:focus-within {
    outline: 2px solid ${color.focus};
    outline-offset: 2px;
  }

  @media (min-width: 1024px) {
    gap: 16px;
    border-width: 2px;
    border-color: ${color.accent};
    box-shadow: ${searchShadow};
    color: ${color.text};
  }
`

const FieldIcon = styled(SearchIcon)`
  display: none;
  flex: 0 0 auto;

  @media (min-width: 1024px) {
    display: block;
  }
`

const Field = styled.input`
  flex: 1;
  min-width: 0;
  height: auto;
  border: 0;
  border-radius: 0;
  padding: 0;
  background: transparent;
  color: ${color.text};
  font-size: 16px;
  line-height: 1.5;

  &::placeholder {
    color: ${color.textDisabled};
  }

  &:focus-visible {
    outline: none;
  }
`

const SuggestionLayer = styled.div`
  position: fixed;
  z-index: 2;
  top: var(--suggestion-top, 0px);
  left: var(--suggestion-left, 0px);
  width: var(--suggestion-width, 100%);
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;

  @media (min-width: 1024px) {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    width: auto;
  }
`

const Suggestions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
`

const Suggestion = styled(Link)<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: 10px;
  gap: 10px;
  background: ${(props) => (props.$selected ? color.successPressed : color.background)};
  color: ${color.text};
  font-size: 16px;
  line-height: 1.5;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid ${color.focus};
    outline-offset: 2px;
  }
`

const NoSuggestion = styled.p`
  margin: 0;
  padding: 10px;
  color: ${color.textDisabled};
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
`

const Submit = styled.button`
  ${solidControl}
  position: relative;
  width: 57px;
  flex: 0 0 57px;
  padding: 0;

  .label {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (min-width: 1024px) {
    width: auto;
    flex: 0 0 auto;
    padding: 12px 32px;

    .label {
      position: static;
      width: auto;
      height: auto;
      margin: 0;
      overflow: visible;
      clip: auto;
    }

    .icon {
      display: none;
    }
  }
`

const Layout = styled(Inset)`
  @media (min-width: 1024px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 48px;
    row-gap: 0;
    align-items: stretch;
  }
`

const Results = styled.section`
  margin-top: 32px;
`

const ResultsTitle = styled.h2`
  font-size: 40px;
  font-weight: 700;
  line-height: 1.2;
`

const ResultList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`

const ResultLink = styled(Link)`
  display: block;
  margin-top: 24px;
  color: ${color.text};
  text-decoration: none;

  h3 {
    font-size: 32px;
    font-weight: 700;
    line-height: 1.2;
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  p {
    margin-top: 16px;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.5;
    text-decoration: none;
  }

  &:focus-visible {
    outline: 2px solid ${color.focus};
    outline-offset: 4px;
    box-shadow: none;
  }

  @media (min-width: 1024px) {
    margin-top: 32px;
  }
`

const EmptyTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
`

const EmptyCopy = styled.p`
  margin-top: 16px;
  font-size: 14px;
  line-height: 1.5;
`

type Status = "idle" | "blank" | "results" | "empty" | "error"

type OverlayBox = {
  top: number
  left: number
  width: number
}

export function HomeHero() {
  const listId = useId()
  const fieldWrapRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const iconOpensField = useRef(false)
  const [query, setQuery] = useState("")
  const [placeholder, setPlaceholder] = useState(placeholderMobile)
  const [isDesktop, setIsDesktop] = useState(false)
  const [results, setResults] = useState<Atendimento[]>([])
  const [status, setStatus] = useState<Status>("idle")
  const [expanded, setExpanded] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [overlayBox, setOverlayBox] = useState<OverlayBox | null>(null)
  const suggestions = normalizeQuery(query) ? searchAtendimentos(query).slice(0, 3) : []
  const listOpen = expanded && normalizeQuery(query).length > 0
  const activeId =
    activeIndex >= 0 && suggestions[activeIndex]
      ? `${listId}-option-${suggestions[activeIndex].id}`
      : undefined
  const placement = isDesktop ? "inline" : "overlay"
  const overlayStyle = {
    "--suggestion-top": overlayBox ? `${overlayBox.top}px` : "0px",
    "--suggestion-left": overlayBox ? `${overlayBox.left}px` : "0px",
    "--suggestion-width": overlayBox ? `${overlayBox.width}px` : "100%",
  } as CSSProperties

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    let media: MediaQueryList
    try {
      media = window.matchMedia("(min-width: 1024px)")
    } catch {
      return
    }
    const apply = () => {
      setIsDesktop(media.matches)
      setPlaceholder(media.matches ? placeholderDesktop : placeholderMobile)
    }
    apply()
    media.addEventListener?.("change", apply)
    return () => media.removeEventListener?.("change", apply)
  }, [])

  useLayoutEffect(() => {
    if (!listOpen) return
    const place = () => {
      const rect = fieldWrapRef.current?.getBoundingClientRect()
      if (!rect) return
      setOverlayBox((current) => {
        if (current?.top === rect.bottom && current.left === rect.left && current.width === rect.width) {
          return current
        }
        return { top: rect.bottom, left: rect.left, width: rect.width }
      })
    }
    place()
    window.addEventListener("resize", place)
    window.addEventListener("scroll", place, true)
    return () => {
      window.removeEventListener("resize", place)
      window.removeEventListener("scroll", place, true)
    }
  }, [listOpen])

  function onQueryChange(value: string) {
    setQuery(value)
    setExpanded(normalizeQuery(value).length > 0)
    setActiveIndex(-1)
  }

  function onQueryFocus() {
    setExpanded(true)
  }

  function onQueryBlur(event: FocusEvent<HTMLInputElement>) {
    const next = event.relatedTarget
    if (next instanceof Node && fieldWrapRef.current?.contains(next)) return
    setExpanded(false)
    setActiveIndex(-1)
  }

  function onQueryKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setExpanded(false)
      setActiveIndex(-1)
      return
    }

    if (!listOpen || suggestions.length === 0) return

    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((current) => (current + 1) % suggestions.length)
      return
    }

    if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((current) => (current <= 0 ? suggestions.length - 1 : current - 1))
    }
  }

  function onSubmitPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (isDesktop || document.activeElement === inputRef.current) {
      iconOpensField.current = false
      return
    }
    iconOpensField.current = true
    event.preventDefault()
    inputRef.current?.focus()
  }

  function onSubmitClick(event: MouseEvent<HTMLButtonElement>) {
    if (!iconOpensField.current) return
    event.preventDefault()
    iconOpensField.current = false
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setExpanded(false)
    setActiveIndex(-1)
    if (!normalizeQuery(query)) {
      setResults([])
      setStatus("blank")
      return
    }

    try {
      const next = await loadSearchResults(query)
      setResults(next)
      setStatus(next.length > 0 ? "results" : "empty")
    } catch {
      setResults([])
      setStatus("error")
    }
  }

  return (
    <Hero>
      <Layout>
        <Intro>
          <Title>
            Olá, você está
            <br />
            na Lacrei Saúde!
          </Title>
          <Support>
            Conectamos pessoas <strong>LGBTQIAPN+</strong> <Break />
            com profissionais de saúde qualificados, <Break />
            proporcionando experiências de <Break />
            cuidado seguras e inclusivas.
          </Support>
        </Intro>
        <WebIllustration>
          <WebImage
            src={illustrationWeb}
            alt="Grupo de pessoas sorrindo, juntas."
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority
          />
        </WebIllustration>
        <Search role="search" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="query">
            Buscar atendimento
          </label>
          <FieldWrap ref={fieldWrapRef}>
            <FieldIcon />
            <Field
              ref={inputRef}
              id="query"
              name="q"
              type="search"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={listOpen && suggestions.length > 0}
              aria-controls={listOpen && suggestions.length > 0 ? listId : undefined}
              aria-activedescendant={activeId}
              value={query}
              placeholder={placeholder}
              onChange={(event) => onQueryChange(event.target.value)}
              onFocus={onQueryFocus}
              onBlur={onQueryBlur}
              onKeyDown={onQueryKeyDown}
            />
            <Submit type="submit" onPointerDown={onSubmitPointerDown} onClick={onSubmitClick}>
              <SearchIcon className="icon" />
              <span className="label">Pesquisar</span>
            </Submit>
            {listOpen ? (
              <SuggestionLayer data-placement={placement} style={overlayStyle}>
                {suggestions.length > 0 ? (
                  <Suggestions id={listId} role="listbox" data-placement={placement}>
                    {suggestions.map((item, index) => (
                      <Suggestion
                        key={item.id}
                        id={`${listId}-option-${item.id}`}
                        role="option"
                        aria-selected={index === activeIndex}
                        href={`/atendimento/${item.id}`}
                        $selected={index === activeIndex}
                        onMouseDown={(event) => event.preventDefault()}
                        onMouseEnter={() => setActiveIndex(index)}
                      >
                        {item.title}
                      </Suggestion>
                    ))}
                  </Suggestions>
                ) : (
                  <NoSuggestion role="status">Nenhum resultado</NoSuggestion>
                )}
              </SuggestionLayer>
            ) : null}
          </FieldWrap>
        </Search>
        <MobileIllustration>
          <Image
            src={illustrationMobile}
            alt="Grupo de pessoas sorrindo, juntas."
            sizes="100vw"
            style={{ width: "100%", height: "auto" }}
          />
        </MobileIllustration>
      </Layout>
      <Inset>
        {status === "blank" ? (
          <Results>
            <EmptyTitle>Digite um termo para buscar</EmptyTitle>
            <EmptyCopy role="status">Você continua nesta página.</EmptyCopy>
          </Results>
        ) : null}
        {status === "empty" ? (
          <Results>
            <EmptyTitle>Nenhum atendimento encontrado</EmptyTitle>
            <EmptyCopy role="status">
              Não há resultados para essa busca. Você continua nesta página.
            </EmptyCopy>
          </Results>
        ) : null}
        {status === "error" ? (
          <Results>
            <EmptyTitle>Não foi possível buscar</EmptyTitle>
            <EmptyCopy role="status">
              A busca não foi concluída. Você continua nesta página.
            </EmptyCopy>
          </Results>
        ) : null}
        {status === "results" ? (
          <Results aria-live="polite">
            <ResultsTitle>Resultados</ResultsTitle>
            <ResultList>
              {results.map((item) => (
                <li key={item.id}>
                  <ResultLink href={`/atendimento/${item.id}`}>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </ResultLink>
                </li>
              ))}
            </ResultList>
          </Results>
        ) : null}
      </Inset>
    </Hero>
  )
}
