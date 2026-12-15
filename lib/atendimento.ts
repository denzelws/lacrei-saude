export type Atendimento = {
  id: string
  title: string
  summary: string
}

export const atendimentos: readonly Atendimento[] = [
  {
    id: "escuta-inicial",
    title: "Escuta inicial",
    summary:
      "Uma conversa para entender o que você precisa antes de seguir com o atendimento.",
  },
  {
    id: "acompanhamento",
    title: "Acompanhamento",
    summary:
      "Encontros de retorno para quem já começou um cuidado e quer continuar.",
  },
  {
    id: "orientacao",
    title: "Orientação",
    summary: "Um espaço para tirar dúvidas e decidir o próximo passo com calma.",
  },
]

export function normalizeQuery(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("pt-BR")
    .trim()
    .replace(/\s+/g, " ")
}

export function searchAtendimentos(
  query: string,
  source: readonly Atendimento[] = atendimentos,
): Atendimento[] {
  const normalized = normalizeQuery(query)
  if (!normalized) return []

  return source.filter((item) => {
    const haystack = normalizeQuery(`${item.title} ${item.summary}`)
    return haystack.includes(normalized)
  })
}

export function getAtendimento(
  id: string,
  source: readonly Atendimento[] = atendimentos,
): Atendimento | null {
  return source.find((item) => item.id === id) ?? null
}
