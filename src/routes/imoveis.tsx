import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ListingView } from "@/components/listing/ListingView";
import { parseListingSearch } from "@/lib/search";
import { buildMeta } from "@/lib/seo";

export const Route = createFileRoute("/imoveis")({
  validateSearch: parseListingSearch,
  component: Page,
  head: () =>
    buildMeta({
      title: "Imóveis em Feira de Santana — Corretora Fênix",
      description:
        "Casas, apartamentos, terrenos e imóveis comerciais à venda e para aluguel em Feira de Santana (BA). Filtre por bairro, preço e tipo.",
      path: "/imoveis",
      ogType: "website",
    }),
});

function Page() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/imoveis" });
  return (
    <ListingView
      kind="imovel"
      search={search}
      onSearch={(next) => {
        void navigate({ search: next, replace: true });
      }}
    />
  );
}
