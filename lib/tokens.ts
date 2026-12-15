export const color = {
  text: "#2D2D2D",
  textDisabled: "#515151",
  accent: "#018762",
  accentHover: "#007756",
  accentPressed: "#014C37",
  disabled: "#CFCFCF",
  focus: "#28588A",
  background: "#FFFFFF",
  headerStart: "#F5FFFB",
  borderDefault: "#131313",
  successPressed: "#80CAB1",
} as const

export const focusShadow = "0 5px 10px #0000004D"
export const searchShadow = "0 1px 8px #0000000D"

export const contentInset = `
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

export const solidControl = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  padding: 12px 32px;
  border: 0;
  border-radius: 8px;
  background: ${color.accent};
  color: ${color.background};
  font-size: 16px;
  font-weight: 700;
  line-height: 1.5;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background: ${color.accentHover};
  }

  &:active {
    background: ${color.accentPressed};
  }

  &:focus-visible {
    outline: 2px solid ${color.focus};
    outline-offset: 2px;
    box-shadow: ${focusShadow};
  }
`
