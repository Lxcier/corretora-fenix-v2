import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { byKind, type AssetKind } from "@/data/catalog";
import { AssetCard } from "@/components/site/AssetCard";
import { Frame } from "@/components/site/Frame";
import { fieldClass } from "@/components/ui/button";
import type { ListingSearch } from "@/lib/search";

const propertyTypes = [
  ["", "Todos"],
  ["casa", "Casas"],
  ["apartamento", "Apartamentos"],
  ["terreno", "Terrenos"],
  ["comercial", "Comercial"],
] as const;

const vehicleTypes = [
  ["", "Todos"],
  ["carro", "Carros"],
  ["suv", "SUVs"],
  ["moto", "Motos"],
] as const;

export function ListingView({
  kind,
  search,
  onSearch,
}: {
  kind: AssetKind;
  search: ListingSearch;
  onSearch: (next: ListingSearch) => void;
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const title = kind === "imovel" ? "Imóveis" : "Veículos";
  const subtypes = kind === "imovel" ? propertyTypes : vehicleTypes;

  const cities = useMemo(() => {
    return [...new Set(byKind(kind).map((asset) => asset.city))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [kind]);

  const results = useMemo(() => {
    const q = search.q?.toLowerCase();
    let list = byKind(kind).filter((asset) => {
      if (search.intencao === "aluguel" && !asset.forRent) return false;
      if (search.intencao === "venda" && !asset.forSale) return false;
      if (search.cidade && asset.city !== search.cidade) return false;
      if (search.subtipo) {
        const tag = asset.propertyType ?? asset.vehicleType;
        if (tag !== search.subtipo) return false;
      }
      if (kind === "imovel" && search.quartos && (asset.bedrooms ?? 0) < search.quartos) return false;
      const price = search.intencao === "aluguel" ? asset.rentPrice ?? Number.POSITIVE_INFINITY : asset.price;
      if (search.min && price < search.min) return false;
      if (search.max && price > search.max) return false;
      if (!q) return true;
      const blob = `${asset.title} ${asset.city} ${asset.neighborhood} ${asset.summary} ${asset.code}`.toLowerCase();
      return blob.includes(q);
    });
    if (search.ordem === "menor") {
      list = [...list].sort((a, b) => (search.intencao === "aluguel" ? (a.rentPrice ?? 0) - (b.rentPrice ?? 0) : a.price - b.price));
    } else if (search.ordem === "maior") {
      list = [...list].sort((a, b) => (search.intencao === "aluguel" ? (b.rentPrice ?? 0) - (a.rentPrice ?? 0) : b.price - a.price));
    }
    return list;
  }, [kind, search]);

  function patch(partial: Partial<ListingSearch>) {
    const next = { ...search, ...partial };
    (Object.keys(next) as (keyof ListingSearch)[]).forEach((key) => {
      if (next[key] === undefined || next[key] === "") delete next[key];
    });
    onSearch(next);
  }

  return (
    <Frame>
      <main className="mx-auto max-w-6xl px-4 pt-28 pb-16">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Carteira</p>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
          <h1 className="font-display text-5xl font-semibold text-primary">{title}</h1>
          <p className="text-sm text-muted">{results.length} {results.length === 1 ? "anúncio" : "anúncios"}</p>
        </div>

        <div className="mt-6 rounded-card border border-line bg-surface p-4">
          <div className="flex flex-wrap gap-2">
            {subtypes.map(([value, label]) => {
              const active = (search.subtipo ?? "") === value;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => patch({ subtipo: value || undefined })}
                  className={`h-10 rounded-full px-4 text-sm font-semibold ${active ? "bg-primary text-on-primary" : "bg-bg text-ink"}`}
                >
                  {label}
                </button>
              );
            })}
            <button
              type="button"
              className="ml-auto inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold md:hidden"
              onClick={() => setFiltersOpen((value) => !value)}
            >
              <SlidersHorizontal className="size-4" />
              Filtros
            </button>
          </div>

          <div className={`mt-4 grid gap-3 md:grid-cols-4 ${filtersOpen ? "grid" : "hidden md:grid"}`}>
            <input
              className={fieldClass}
              placeholder="Buscar por nome, bairro, código"
              defaultValue={search.q ?? ""}
              onChange={(event) => patch({ q: event.target.value.trim() || undefined })}
            />
            <select
              className={fieldClass}
              value={search.cidade ?? ""}
              onChange={(event) => patch({ cidade: event.target.value || undefined })}
            >
              <option value="">Todas as cidades</option>
              {cities.map((city) => (
                <option key={city}>{city}</option>
              ))}
            </select>
            <select
              className={fieldClass}
              value={search.intencao ?? ""}
              onChange={(event) => patch({ intencao: event.target.value === "venda" || event.target.value === "aluguel" ? event.target.value : undefined })}
            >
              <option value="">Venda e aluguel</option>
              <option value="venda">Só venda</option>
              <option value="aluguel">Só aluguel</option>
            </select>
            <select
              className={fieldClass}
              value={search.ordem ?? "recentes"}
              onChange={(event) =>
                patch({
                  ordem: event.target.value === "menor" || event.target.value === "maior" ? event.target.value : undefined,
                })
              }
            >
              <option value="recentes">Mais recentes</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
            <input
              className={fieldClass}
              inputMode="numeric"
              placeholder={search.intencao === "aluguel" ? "Aluguel mín." : "Preço mín."}
              defaultValue={search.min ?? ""}
              onBlur={(event) => patch({ min: event.target.value ? Number(event.target.value) : undefined })}
            />
            <input
              className={fieldClass}
              inputMode="numeric"
              placeholder={search.intencao === "aluguel" ? "Aluguel máx." : "Preço máx."}
              defaultValue={search.max ?? ""}
              onBlur={(event) => patch({ max: event.target.value ? Number(event.target.value) : undefined })}
            />
            {kind === "imovel" && (
              <select
                className={fieldClass}
                value={search.quartos ?? ""}
                onChange={(event) => patch({ quartos: event.target.value ? Number(event.target.value) : undefined })}
              >
                <option value="">Quartos</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            )}
            <button type="button" className="h-12 text-sm font-semibold text-primary" onClick={() => onSearch({})}>
              Limpar filtros
            </button>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="mt-10 rounded-card border border-dashed border-line bg-surface px-6 py-16 text-center">
            <p className="font-display text-3xl font-semibold">Nada com esses filtros</p>
            <p className="mt-2 text-muted">Solta a cidade ou o teto de preço — ou encomenda o que não está na vitrine.</p>
            <button type="button" className="mt-5 font-semibold text-primary" onClick={() => onSearch({})}>
              Ver a carteira inteira
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        )}
      </main>
    </Frame>
  );
}
