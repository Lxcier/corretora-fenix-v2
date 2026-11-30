import { Link } from "@tanstack/react-router";
import { assets } from "@/data/catalog";
import { Frame } from "@/components/site/Frame";
import { brl, km } from "@/lib/format";
import { usePrefs } from "@/lib/prefs";

export function CompareView() {
  const ids = usePrefs((state) => state.compare);
  const hydrated = usePrefs((state) => state.hydrated);
  const clear = usePrefs((state) => state.clearCompare);
  const selected = ids.map((id) => assets.find((asset) => asset.id === id)).filter((asset) => asset != null);

  const rows: { label: string; cells: string[] }[] = [
    { label: "Preço", cells: selected.map((asset) => brl(asset.price)) },
    { label: "Aluguel", cells: selected.map((asset) => (asset.rentPrice ? brl(asset.rentPrice) : "—")) },
    { label: "Cidade", cells: selected.map((asset) => `${asset.neighborhood}, ${asset.city}`) },
    {
      label: "Medida",
      cells: selected.map((asset) =>
        asset.kind === "imovel" ? (asset.area ? `${asset.area} m²` : "—") : asset.year ? String(asset.year) : "—",
      ),
    },
    {
      label: "Uso",
      cells: selected.map((asset) =>
        asset.kind === "imovel"
          ? asset.bedrooms
            ? `${asset.bedrooms} quartos`
            : (asset.propertyType ?? "—")
          : asset.mileage
            ? km(asset.mileage)
            : "—",
      ),
    },
    {
      label: "Extra",
      cells: selected.map((asset) =>
        asset.kind === "imovel"
          ? [asset.condoFee ? `Cond. ${brl(asset.condoFee)}` : null, asset.parking ? `${asset.parking} vagas` : null].filter(Boolean).join(" · ") || "—"
          : [asset.fuel, asset.transmission].filter(Boolean).join(" · ") || "—",
      ),
    },
  ];

  return (
    <Frame>
      <main className="mx-auto max-w-6xl px-4 pt-28 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold tracking-widest text-accent uppercase">Lado a lado</p>
            <h1 className="mt-1 font-display text-5xl font-semibold text-primary">Comparar</h1>
          </div>
          {selected.length > 0 && (
            <button type="button" onClick={clear} className="h-11 text-sm font-semibold text-primary">
              Limpar
            </button>
          )}
        </div>
        <p className="mt-2 text-muted">Até três anúncios. Use o ícone de balança no card.</p>

        {!hydrated ? (
          <p className="mt-10 text-muted">Carregando...</p>
        ) : selected.length === 0 ? (
          <div className="mt-10 rounded-card border border-dashed border-line bg-surface px-6 py-16 text-center">
            <p className="font-display text-3xl font-semibold">Nada para comparar</p>
            <Link to="/imoveis" className="mt-5 inline-flex h-12 items-center rounded-xl bg-primary px-5 font-semibold text-on-primary">
              Escolher imóveis
            </Link>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-card border border-line bg-surface">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr>
                  <th className="p-4" />
                  {selected.map((asset) => (
                    <th key={asset.id} className="p-4 align-top font-normal">
                      <Link to="/ativo/$id" params={{ id: asset.id }}>
                        <img src={asset.images[0]} alt="" className="h-28 w-full rounded-lg object-cover" />
                        <span className="mt-3 block font-display text-2xl font-semibold">{asset.title}</span>
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th className="p-4 font-semibold text-muted">{row.label}</th>
                    {row.cells.map((cell, index) => (
                      <td key={`${row.label}-${index}`} className="p-4">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </Frame>
  );
}
