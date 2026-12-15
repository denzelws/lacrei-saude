export type DetailSection = {
  heading: string
  paragraphs: readonly string[]
}

export type DetailContent = {
  introduction: string
  sections: readonly DetailSection[]
}

const detailContent = {
  "escuta-inicial": {
    introduction:
      "A escuta inicial é o primeiro contato desta jornada. Ela existe para a pessoa ser ouvida antes de decidir se segue para outra modalidade.",
    sections: [
      {
        heading: "Para que serve",
        paragraphs: [
          "Este é um espaço para começar. A conversa ajuda a entender o que a pessoa procura neste momento.",
          "Ela não é um diagnóstico e não promete um resultado. O propósito é abrir o cuidado com atenção.",
        ],
      },
      {
        heading: "O que pode ser compartilhado",
        paragraphs: [
          "A pessoa pode contar, no seu tempo, o que a trouxe até aqui, como prefere ser chamada e o que considera importante neste primeiro contato.",
          "Não há uma lista obrigatória. O que for dito fica a critério de quem chega.",
        ],
      },
      {
        heading: "Lugar na jornada",
        paragraphs: [
          "A escuta inicial organiza o começo. Depois dela, a pessoa pode conhecer o acompanhamento ou a orientação, se uma dessas modalidades fizer sentido para o que ela precisa.",
        ],
      },
    ],
  },
  acompanhamento: {
    introduction:
      "O acompanhamento é a modalidade de quem já começou um cuidado e quer continuar, sem precisar recomeçar do zero.",
    sections: [
      {
        heading: "Para que serve",
        paragraphs: [
          "Ele sustenta a continuidade. É o lugar para retomar o que já foi conversado e seguir com o cuidado.",
        ],
      },
      {
        heading: "Continuidade do cuidado",
        paragraphs: [
          "Continuar não significa repetir a escuta inicial. Significa ter um espaço para permanecer no cuidado ao longo do tempo, no ritmo da própria pessoa.",
          "Esta página não define prazo, frequência nem um profissional. Ela descreve a possibilidade de seguir.",
        ],
      },
      {
        heading: "O que dá para compreender",
        paragraphs: [
          "Na continuidade, a pessoa entende que o cuidado pode ter retorno. O acompanhamento não garante um desfecho. Ele explica que a jornada pode permanecer aberta.",
        ],
      },
    ],
  },
  orientacao: {
    introduction:
      "A orientação é um espaço para tirar dúvidas e olhar os próximos passos com calma, entre as modalidades disponíveis aqui.",
    sections: [
      {
        heading: "Para que serve",
        paragraphs: [
          "Ela oferece esclarecimento. A pessoa pode perguntar o que diferencia um primeiro contato, um retorno e uma conversa para decidir o caminho.",
        ],
      },
      {
        heading: "Que esclarecimento oferece",
        paragraphs: [
          "As respostas ficam no âmbito destas três modalidades. Esta página não indica especialidade, procedimento, preço ou condição de acesso.",
        ],
      },
      {
        heading: "Possíveis próximos passos",
        paragraphs: [
          "A orientação ajuda a pessoa a nomear um caminho entre a escuta inicial, o acompanhamento e a própria orientação.",
          "A escolha continua com quem busca. Nada aqui garante um desfecho.",
        ],
      },
    ],
  },
} as const satisfies Record<string, DetailContent>

export function getDetailContent(id: string): DetailContent | null {
  if (!(id in detailContent)) return null
  return detailContent[id as keyof typeof detailContent]
}
