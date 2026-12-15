import { getAtendimento, searchAtendimentos } from "@/lib/atendimento"
import { http, HttpResponse } from "msw"

export const handlers = [
  http.get("/api/atendimentos", ({ request }) => {
    const query = new URL(request.url).searchParams.get("q") ?? ""
    return HttpResponse.json(searchAtendimentos(query))
  }),
  http.get("/api/atendimentos/:id", ({ params }) => {
    const item = getAtendimento(String(params.id))
    if (!item) return new HttpResponse(null, { status: 404 })
    return HttpResponse.json(item)
  }),
]
