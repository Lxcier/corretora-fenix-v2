import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ListingView } from "@/components/listing/ListingView";
import { parseListingSearch } from "@/lib/search";

export const Route = createFileRoute("/veiculos")({
  validateSearch: parseListingSearch,
  component: Page,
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
