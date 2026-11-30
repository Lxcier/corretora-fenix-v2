import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Bath,
  BedDouble,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Ruler,
  Scale,
} from "lucide-react";
import { assets, getAsset, type Asset } from "@/data/catalog";
import { AssetCard } from "@/components/site/AssetCard";
import { Frame, notifyCompare } from "@/components/site/Frame";
import { Button, fieldClass } from "@/components/ui/button";
import { waForAsset } from "@/lib/contact";
import { brl, km } from "@/lib/format";
import { buildSchedule } from "@/lib/finance";
import { saveLead } from "@/lib/leads";
import { usePrefs } from "@/lib/prefs";

function priceLine(asset: Asset) {
  return asset.forRent && asset.rentPrice
    ? `${brl(asset.price)} ou ${brl(asset.rentPrice)}/mês`
    : brl(asset.price);
}

export function AssetView({ id }: { id: string }) {
  const asset = getAsset(id);
  if (!asset) {
    return (
      <Frame>
        <main className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 pt-24 text-center">
          <p className="font-display text-6xl font-bold text-primary">404</p>
          <h1 className="mt-2 font-display text-3xl font-semibold">Anúncio não encontrado</h1>
          <p className="mt-2 text-muted">Esse código saiu da carteira ou o link está incompleto.</p>
          <Link to="/" className="mt-6 inline-flex h-12 items-center rounded-xl bg-primary px-5 font-semibold text-on-primary">
            Voltar ao início
          </Link>
        </main>
      </Frame>
    );
  }

  return <Detail asset={asset} />;
}

function Detail({ asset }: { asset: Asset }) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [visit, setVisit] = useState({ nome: "", contato: "", quando: "" });
  const favorite = usePrefs((state) => state.favorites.includes(asset.id));
  const hydrated = usePrefs((state) => state.hydrated);
  const toggleFavorite = usePrefs((state) => state.toggleFavorite);
  const toggleCompare = usePrefs((state) => state.toggleCompare);
  const photo = asset.images[index] ?? asset.images[0];
  const financeBase = Math.round(asset.price * 0.8);
  const preview = buildSchedule(financeBase, 10.49, asset.kind === "imovel" ? 360 : 48, "price")[0];
  const similar = assets
    .filter((item) => item.kind === asset.kind && item.id !== asset.id && (item.city === asset.city || item.propertyType === asset.propertyType || item.vehicleType === asset.vehicleType))
    .slice(0, 3);

  function step(dir: number) {
    setIndex((current) => (current + dir + asset.images.length) % asset.images.length);
  }

  return (
    <Frame>
      <main className="mx-auto max-w-6xl px-4 pt-28 pb-16">
        <p className="text-sm text-muted">
          <Link to={asset.kind === "imovel" ? "/imoveis" : "/veiculos"} className="hover:text-primary">
            {asset.kind === "imovel" ? "Imóveis" : "Veículos"}
          </Link>
          <span> / {asset.code}</span>
        </p>
        <div className="mt-3 grid gap-8 lg:grid-cols-[1.6fr_0.8fr]">
          <div>
            <div className="relative overflow-hidden rounded-card bg-hero">
              <img src={photo} alt={asset.title} className="h-72 w-full object-cover sm:h-96 lg:aspect-video lg:h-auto" />
              {asset.images.length > 1 && (
                <>
                  <button type="button" aria-label="Foto anterior" onClick={() => step(-1)} className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-surface/90">
                    <ChevronLeft />
                  </button>
                  <button type="button" aria-label="Próxima foto" onClick={() => step(1)} className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-surface/90">
                    <ChevronRight />
                  </button>
                </>
              )}
            </div>
            {asset.images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {asset.images.map((src, photoIndex) => (
                  <button key={src} type="button" onClick={() => setIndex(photoIndex)} className={`shrink-0 overflow-hidden rounded-lg border-2 ${photoIndex === index ? "border-primary" : "border-transparent"}`}>
                    <img src={src} alt="" className="h-16 w-24 object-cover" />
                  </button>
                ))}
              </div>
            )}

            <h1 className="mt-6 font-display text-4xl font-semibold md:text-5xl">{asset.title}</h1>
            <p className="mt-2 flex items-center gap-1 text-muted">
              <MapPin className="size-4" /> {asset.neighborhood} · {asset.city}/{asset.state}
            </p>
            <p className="mt-4 leading-relaxed text-muted">{asset.description}</p>

            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {asset.kind === "imovel" ? (
                <>
                  {asset.area != null && <Fact icon={Ruler} label="Área" value={`${asset.area} m²`} />}
                  {asset.bedrooms != null && <Fact icon={BedDouble} label="Quartos" value={String(asset.bedrooms)} />}
                  {asset.bathrooms != null && <Fact icon={Bath} label="Banheiros" value={String(asset.bathrooms)} />}
                  {asset.parking != null && <Fact icon={Scale} label="Vagas" value={String(asset.parking)} />}
                </>
              ) : (
                <>
                  <Fact icon={Calendar} label="Ano" value={String(asset.year)} />
                  <Fact icon={Gauge} label="Km" value={asset.mileage != null ? km(asset.mileage) : "—"} />
                  <Fact icon={Fuel} label="Combustível" value={asset.fuel ?? "—"} />
                  <Fact icon={Scale} label="Câmbio" value={asset.transmission ?? "—"} />
                </>
              )}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {asset.points.map((point) => (
                <span key={point} className="rounded-full bg-surface px-3 py-1 text-sm font-medium ring-1 ring-line">
                  {point}
                </span>
              ))}
            </div>
          </div>

          <aside className="h-fit space-y-4 lg:sticky lg:top-28">
            <div className="rounded-card border border-line bg-surface p-5">
              <p className="text-sm text-muted">{asset.code}</p>
              <p className="mt-1 font-display text-4xl font-bold text-primary">{brl(asset.price)}</p>
              {asset.rentPrice && <p className="text-sm text-muted">Aluguel {brl(asset.rentPrice)} / mês</p>}
              {(asset.condoFee || asset.iptu) && (
                <p className="mt-2 text-sm text-muted">
                  {asset.condoFee ? `Condomínio ${brl(asset.condoFee)}` : ""}
                  {asset.condoFee && asset.iptu ? " · " : ""}
                  {asset.iptu ? `IPTU ${brl(asset.iptu)}/mês` : ""}
                </p>
              )}
              {preview && (
                <p className="mt-3 rounded-xl bg-bg px-3 py-3 text-sm">
                  Entrada de 20% e o resto em {asset.kind === "imovel" ? "360" : "48"} meses na PRICE fica em torno de{" "}
                  <strong>{brl(preview.payment)}</strong> na primeira parcela.
                  <Link to="/financiamento" search={{ ativo: asset.id }} className="mt-1 block font-semibold text-primary">
                    Abrir simulador
                  </Link>
                </p>
              )}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => toggleFavorite(asset.id)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line font-semibold"
                >
                  <Heart className={hydrated && favorite ? "size-4 fill-primary text-primary" : "size-4"} />
                  Salvar
                </button>
                <button
                  type="button"
                  onClick={() => notifyCompare(toggleCompare(asset.id))}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line font-semibold"
                >
                  <Scale className="size-4" />
                  Comparar
                </button>
              </div>
              <a
                href={waForAsset(asset)}
                className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-xl bg-accent font-semibold text-ink hover:bg-accent-dark"
              >
                Chamar no WhatsApp
              </a>
              <Link
                to="/negociacao"
                search={{ ativo: asset.id }}
                className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary font-semibold text-on-primary hover:bg-primary-dark"
              >
                Fazer proposta
              </Link>
            </div>

            <form
              className="rounded-card border border-line bg-surface p-5"
              onSubmit={(event) => {
                event.preventDefault();
                saveLead({
                  fluxo: "visita",
                  titulo: `Visita — ${asset.title}`,
                  detalhe: `${asset.code}. Quando: ${visit.quando || "a combinar"}.`,
                  nome: visit.nome.trim(),
                  contato: visit.contato.trim(),
                });
                void navigate({ to: "/confirmacao" });
              }}
            >
              <h2 className="font-display text-2xl font-semibold">Agendar visita</h2>
              <div className="mt-3 space-y-2">
                <input required className={fieldClass} placeholder="Nome" value={visit.nome} onChange={(event) => setVisit({ ...visit, nome: event.target.value })} />
                <input required className={fieldClass} placeholder="WhatsApp" value={visit.contato} onChange={(event) => setVisit({ ...visit, contato: event.target.value })} />
                <input className={fieldClass} placeholder="Dia e período" value={visit.quando} onChange={(event) => setVisit({ ...visit, quando: event.target.value })} />
                <Button type="submit" className="w-full">Pedir horário</Button>
              </div>
            </form>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-3xl font-semibold text-primary">Parecidos</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {similar.map((item) => (
                <AssetCard key={item.id} asset={item} />
              ))}
            </div>
          </section>
        )}
      </main>
    </Frame>
  );
}

function Fact({ icon: Icon, label, value }: { icon: typeof Ruler; label: string; value: string }) {
  return (
    <li className="rounded-xl border border-line bg-surface p-3">
      <Icon className="size-4 text-primary" />
      <p className="mt-2 text-xs text-muted">{label}</p>
      <p className="font-semibold">{value}</p>
    </li>
  );
}
