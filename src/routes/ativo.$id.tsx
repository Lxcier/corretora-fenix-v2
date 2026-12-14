import { createFileRoute } from "@tanstack/react-router";
import { AssetView } from "@/components/asset/AssetView";
import { getAsset } from "@/data/catalog";
import { brl } from "@/lib/format";
import { imageDims } from "@/lib/image-dims";
import { buildMeta } from "@/lib/seo";

export const Route = createFileRoute("/ativo/$id")({
  component: Page,
  head: ({ params }) => {
    const asset = getAsset(params.id);
    if (!asset) {
      return buildMeta({
        title: "Anúncio não encontrado — Corretora Fênix",
        description: "Esse código saiu da carteira ou o link está incompleto.",
        path: `/ativo/${params.id}`,
        ogType: "article",
      });
    }
    const priceLine =
      asset.forRent && asset.rentPrice
        ? `${brl(asset.price)} ou ${brl(asset.rentPrice)}/mês`
        : brl(asset.price);
    const candidate = asset.images[0];
    const dims = candidate ? imageDims[candidate] : undefined;
    const useAssetImage =
      !!candidate && !!dims && dims.width >= 600 && dims.height >= 315;
    return buildMeta({
      title: `${asset.title} — Corretora Fênix`,
      description: `${asset.summary} ${priceLine}. ${asset.neighborhood}, ${asset.city}/${asset.state}.`,
      path: `/ativo/${params.id}`,
      ogType: "article",
      image: useAssetImage ? candidate : undefined,
      imageAlt: asset.title,
    });
  },
});

function Page() {
  const { id } = Route.useParams();
  return <AssetView id={id} />;
}
