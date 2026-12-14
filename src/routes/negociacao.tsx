import { createFileRoute } from "@tanstack/react-router";
import { DealView } from "@/components/deal/DealView";
import { buildMeta } from "@/lib/seo";

export const Route = createFileRoute("/negociacao")({
  validateSearch: (search: Record<string, unknown>) => ({
    ativo: typeof search.ativo === "string" ? search.ativo : undefined,
  }),
  component: Page,
  head: () =>
    buildMeta({
      title: "Negociação e proposta — Corretora Fênix",
      description:
        "Envie sua proposta para imóveis e veículos em Feira de Santana (BA). Negociação assistida pela Corretora Fênix.",
      path: "/negociacao",
      ogType: "website",
    }),
});

function Page() {
  const { ativo } = Route.useSearch();
  return <DealView assetId={ativo} />;
}
