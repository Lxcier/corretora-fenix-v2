export type Intention = "venda" | "aluguel";
export type SortKey = "recentes" | "menor" | "maior";

export type ListingSearch = {
  q?: string;
  intencao?: Intention;
  cidade?: string;
  ordem?: SortKey;
  min?: number;
  max?: number;
  quartos?: number;
  subtipo?: string;
};

function num(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return undefined;
}

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function parseListingSearch(search: Record<string, unknown>): ListingSearch {
  const intencao = search.intencao === "venda" || search.intencao === "aluguel" ? search.intencao : undefined;
  const ordem =
    search.ordem === "menor" || search.ordem === "maior" || search.ordem === "recentes"
      ? search.ordem
      : undefined;
  return {
    q: text(search.q),
    intencao,
    cidade: text(search.cidade),
    ordem,
    min: num(search.min),
    max: num(search.max),
    quartos: num(search.quartos),
    subtipo: text(search.subtipo),
  };
}
