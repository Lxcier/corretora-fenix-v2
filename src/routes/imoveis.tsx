import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ListingView } from "@/components/listing/ListingView";
import { parseListingSearch } from "@/lib/search";

export const Route = createFileRoute("/imoveis")({
  validateSearch: parseListingSearch,
  component: Page,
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
