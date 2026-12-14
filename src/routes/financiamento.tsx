import { createFileRoute } from "@tanstack/react-router";
import { FinanceView } from "@/components/finance/FinanceView";
import { buildMeta } from "@/lib/seo";

export const Route = createFileRoute("/financiamento")({
  validateSearch: (search: Record<string, unknown>) => ({
    ativo: typeof search.ativo === "string" ? search.ativo : undefined,
  }),
  component: Page,
  head: () =>
    buildMeta({
      title: "Financiamento imobiliário — Corretora Fênix",
      description:
        "Simule financiamento SAC e PRICE para imóveis em Feira de Santana (BA). Calcule parcelas, juros e prazo direto com a Corretora Fênix.",
      path: "/financiamento",
      ogType: "website",
    }),
});

function Page() {
  const { ativo } = Route.useSearch();
  return <FinanceView assetId={ativo} />;
}
