import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ListingView } from "@/components/listing/ListingView";
import { parseListingSearch } from "@/lib/search";
import { buildMeta } from "@/lib/seo";

export const Route = createFileRoute("/veiculos")({
  validateSearch: parseListingSearch,
  component: Page,
  head: () =>
    buildMeta({
      title: "Veículos em Feira de Santana — Corretora Fênix",
      description:
        "Carros, SUVs e motos à venda em Feira de Santana (BA). Seminovos revisados com procedência e negociação direta.",
      path: "/veiculos",
      ogType: "website",
    }),
});

function Page() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/veiculos" });
  return (
    <ListingView
      kind="veiculo"
      search={search}
      onSearch={(next) => {
        void navigate({ search: next, replace: true });
      }}
    />
  );
}
