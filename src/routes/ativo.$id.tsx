import { createFileRoute } from "@tanstack/react-router";
import { AssetView } from "@/components/asset/AssetView";

export const Route = createFileRoute("/ativo/$id")({
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return <AssetView id={id} />;
}
