import { createFileRoute } from "@tanstack/react-router";
import { FinanceView } from "@/components/finance/FinanceView";

export const Route = createFileRoute("/financiamento")({
  validateSearch: (search: Record<string, unknown>) => ({
    ativo: typeof search.ativo === "string" ? search.ativo : undefined,
  }),
  component: Page,
});

function Page() {
  const { ativo } = Route.useSearch();
  return <FinanceView assetId={ativo} />;
}
