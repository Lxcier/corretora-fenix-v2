import { createFileRoute } from "@tanstack/react-router";
import { DealView } from "@/components/deal/DealView";

export const Route = createFileRoute("/negociacao")({
  validateSearch: (search: Record<string, unknown>) => ({
    ativo: typeof search.ativo === "string" ? search.ativo : undefined,
  }),
  component: Page,
});

function Page() {
  const { ativo } = Route.useSearch();
  return <DealView assetId={ativo} />;
}
