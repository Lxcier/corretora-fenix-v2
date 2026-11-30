import { Link } from "@tanstack/react-router";
import { Bath, BedDouble, Gauge, Heart, MapPin, Ruler, Scale } from "lucide-react";
import type { Asset } from "@/data/catalog";
import { brl, km } from "@/lib/format";
import { usePrefs } from "@/lib/prefs";
import { cn } from "@/lib/cn";
import { notifyCompare } from "./Frame";

export function AssetCard({ asset }: { asset: Asset }) {
  const hydrated = usePrefs((state) => state.hydrated);
  const favorite = usePrefs((state) => state.favorites.includes(asset.id));
  const compared = usePrefs((state) => state.compare.includes(asset.id));
  const toggleFavorite = usePrefs((state) => state.toggleFavorite);
  const toggleCompare = usePrefs((state) => state.toggleCompare);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-sm transition-shadow hover:shadow-md">
      <div className="relative">
        <Link to="/ativo/$id" params={{ id: asset.id }} className="block">
          <img src={asset.images[0]} alt={asset.title} className="h-52 w-full object-cover" />
        </Link>
        <div className="absolute top-3 left-3 flex gap-2">
          {asset.isNew && (
            <span className="rounded-full bg-accent px-2 py-1 text-xs font-bold text-ink">Novo</span>
          )}
          {asset.highlight && !asset.isNew && (
            <span className="rounded-full bg-primary px-2 py-1 text-xs font-bold text-on-primary">Destaque</span>
          )}
          {asset.forRent && asset.forSale && (
            <span className="rounded-full bg-hero/80 px-2 py-1 text-xs font-semibold text-on-dark">Venda e aluguel</span>
          )}
        </div>
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            type="button"
            aria-label={compared ? "Tirar da comparação" : "Comparar"}
            aria-pressed={compared}
            onClick={() => notifyCompare(toggleCompare(asset.id))}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full bg-surface/95",
              compared ? "text-primary" : "text-muted",
            )}
          >
            <Scale className="size-5" />
          </button>
          <button
            type="button"
            aria-label={favorite ? "Remover dos favoritos" : "Salvar nos favoritos"}
            aria-pressed={favorite}
            onClick={() => toggleFavorite(asset.id)}
            className="grid h-11 w-11 place-items-center rounded-full bg-surface/95"
          >
            <Heart className={cn("size-5", hydrated && favorite ? "fill-primary text-primary" : "text-muted")} />
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <Link to="/ativo/$id" params={{ id: asset.id }} className="block">
          <h3 className="font-display text-2xl leading-tight font-semibold">{asset.title}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted">
            <MapPin className="size-4 shrink-0" />
            {asset.neighborhood}, {asset.city}
          </p>
        </Link>
        <p className="mt-3 font-display text-3xl font-semibold text-primary">{brl(asset.price)}</p>
        {asset.rentPrice && (
          <p className="text-sm text-muted">ou {brl(asset.rentPrice)} / mês</p>
        )}
        <div className="mt-auto flex flex-wrap gap-3 pt-4 text-sm text-muted">
          {asset.kind === "imovel" ? (
            <>
              {asset.bedrooms != null && (
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="size-4" /> {asset.bedrooms}
                </span>
              )}
              {asset.bathrooms != null && (
                <span className="inline-flex items-center gap-1">
                  <Bath className="size-4" /> {asset.bathrooms}
                </span>
              )}
              {asset.area != null && (
                <span className="inline-flex items-center gap-1">
                  <Ruler className="size-4" /> {asset.area} m²
                </span>
              )}
            </>
          ) : (
            <>
              <span>{asset.year}</span>
              {asset.mileage != null && (
                <span className="inline-flex items-center gap-1">
                  <Gauge className="size-4" /> {km(asset.mileage)}
                </span>
              )}
              <span>{asset.transmission}</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
