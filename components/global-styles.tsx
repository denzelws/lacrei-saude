"use client"

import { color } from "@/lib/tokens"
import styled, { createGlobalStyle } from "styled-components"

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    margin: 0;
    color: ${color.text};
    background: ${color.background};
  }

  h1, h2, h3, p, ul { margin: 0; }
  button, input, a { font: inherit; }
  img { max-width: 100%; }

  .skip-link {
    position: absolute;
    left: 16px;
    top: 16px;
    z-index: 10;
    transform: translateY(-200%);
    padding: 8px 16px;
    border-radius: 8px;
    background: ${color.accent};
    color: ${color.background};
    font-weight: 700;
    text-decoration: none;
  }

  .skip-link:focus {
    transform: none;
  }

  .sr-only {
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

  :focus-visible {
    outline: 2px solid ${color.focus};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }
`

export const Shell = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`

export const Main = styled.main`
  flex: 1;
  padding-top: 24px;
  padding-bottom: 64px;

  @media (min-width: 1024px) {
    padding-top: 48px;
  }
`

export const Inset = styled.div`
  width: 100%;
  margin-inline: auto;
  padding-inline: 24px;

  @media (min-width: 1024px) {
    padding-inline: max(24px, calc((100% - 840px) / 2));
  }

  @media (min-width: 1200px) {
    padding-inline: max(24px, calc((100% - 1116px) / 2));
  }
`
