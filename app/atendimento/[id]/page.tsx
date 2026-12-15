import { AtendimentoDetail, MissingAtendimento } from "@/components/atendimento-detail"
import { atendimentos, getAtendimento } from "@/lib/atendimento"
import type { Metadata } from "next"

type PageProps = {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return atendimentos.map((item) => ({ id: item.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const atendimento = getAtendimento(id)
  return { title: atendimento?.title ?? "Atendimento não encontrado" }
}

export default async function AtendimentoPage({ params }: PageProps) {
  const { id } = await params
  const atendimento = getAtendimento(id)
  if (!atendimento) return <MissingAtendimento />
  return <AtendimentoDetail atendimento={atendimento} />
}
