"use client"

export function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#conteudo"
      onClick={(event) => {
        const heading = document.querySelector<HTMLElement>("#conteudo h1")
        if (!heading) return
        event.preventDefault()
        heading.tabIndex = -1
        heading.focus()
        history.pushState(null, "", "#conteudo")
      }}
    >
      Ir para o conteúdo
    </a>
  )
}
