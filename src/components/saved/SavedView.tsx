import { Link } from "@tanstack/react-router";
import { assets } from "@/data/catalog";
import { AssetCard } from "@/components/site/AssetCard";
import { Frame } from "@/components/site/Frame";
import { usePrefs } from "@/lib/prefs";

export function SavedView() {
  const ids = usePrefs((state) => state.favorites);
  const hydrated = usePrefs((state) => state.hydrated);
  const saved = ids.map((id) => assets.find((asset) => asset.id === id)).filter((asset) => asset != null);

  return (
    <Frame>
      <main className="mx-auto max-w-6xl px-4 pt-28 pb-16">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Sua lista</p>
        <h1 className="mt-1 font-display text-5xl font-semibold text-primary">Favoritos</h1>
        <p className="mt-2 text-muted">Fica neste navegador. O coração no card tira ou coloca o anúncio daqui.</p>
        {!hydrated ? (
          <p className="mt-10 text-muted">Carregando sua lista...</p>
        ) : saved.length === 0 ? (
          <div className="mt-10 rounded-card border border-dashed border-line bg-surface px-6 py-16 text-center">
            <p className="font-display text-3xl font-semibold">Nenhum salvo ainda</p>
            <p className="mt-2 text-muted">Abra a carteira e marque o que quiser revisitar ou comparar.</p>
            <Link to="/imoveis" className="mt-5 inline-flex h-12 items-center rounded-xl bg-primary px-5 font-semibold text-on-primary">
              Ver imóveis
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        )}
      </main>
    </Frame>
  );
}
