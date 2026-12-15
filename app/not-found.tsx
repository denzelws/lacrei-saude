import { NotFoundContent } from "@/components/atendimento-detail"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Página não encontrada",
}

export default function NotFound() {
  return <NotFoundContent />
}
