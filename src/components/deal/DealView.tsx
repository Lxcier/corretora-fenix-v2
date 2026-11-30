import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { assets, getAsset } from "@/data/catalog";
import { Frame } from "@/components/site/Frame";
import { Button, fieldClass } from "@/components/ui/button";
import { brl } from "@/lib/format";
import { saveLead } from "@/lib/leads";

function band(offer: number, ask: number) {
  if (ask <= 0) return { label: "Informe o valor", tone: "A mesa precisa de um preço de referência.", ratio: 0 };
  const ratio = offer / ask;
  if (ratio >= 0.98) return { label: "Alta", tone: "Perto do pedido. Costuma fechar rápido se a documentação estiver pronta.", ratio };
  if (ratio >= 0.93) return { label: "Boa", tone: "Faixa em que a Fênix leva a proposta ao proprietário sem contraproposta automática.", ratio };
  if (ratio >= 0.88) return { label: "Negociável", tone: "Dá conversa, mas espere um meio-termo. Entrada maior ajuda.", ratio };
  return { label: "Baixa", tone: "Abaixo do que a região tem aceitado. Vale ajustar ou oferecer permuta.", ratio };
}

export function DealView({ assetId }: { assetId?: string }) {
  const navigate = useNavigate();
  const initial = assetId ? getAsset(assetId) : undefined;
  const [selected, setSelected] = useState(initial?.id ?? assets[0]?.id ?? "");
  const asset = getAsset(selected);
  const ask = asset?.price ?? 0;
  const [offer, setOffer] = useState(initial ? Math.round(initial.price * 0.95) : 0);
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [nota, setNota] = useState("");
  const [permuta, setPermuta] = useState(false);
  const reading = useMemo(() => band(offer || 0, ask), [offer, ask]);

  return (
    <Frame>
      <main className="mx-auto max-w-3xl px-4 pt-28 pb-16">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Mesa</p>
        <h1 className="mt-1 font-display text-5xl font-semibold text-primary">Negociação</h1>
        <p className="mt-2 text-muted">
          A faixa sugerida fica entre 93% e 100% do pedido. Abaixo disso a proposta ainda pode ser enviada, com a leitura de chance ao lado.
        </p>

        <form
          className="mt-8 space-y-4 rounded-card border border-line bg-surface p-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (!asset) return;
            saveLead({
              fluxo: "proposta",
              titulo: `Proposta — ${asset.title}`,
              detalhe: `${asset.code}. Pedido ${brl(ask)}. Oferta ${brl(offer)}. Chance ${reading.label}. ${permuta ? "Com permuta de veículo." : "Sem permuta."} ${nota}`.trim(),
              nome: nome.trim(),
              contato: contato.trim(),
            });
            void navigate({ to: "/confirmacao" });
          }}
        >
          <label className="block text-sm font-semibold">
            Ativo
            <select
              className={`${fieldClass} mt-1`}
              value={selected}
              onChange={(event) => {
                const next = getAsset(event.target.value);
                setSelected(event.target.value);
                if (next) setOffer(Math.round(next.price * 0.95));
              }}
            >
              {assets.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title} · {brl(item.price)}
                </option>
              ))}
            </select>
          </label>

          {asset && (
            <div className="overflow-hidden rounded-xl border border-line sm:flex">
              <img src={asset.images[0]} alt="" className="h-36 w-full object-cover sm:w-40" />
              <div className="p-4">
                <p className="text-sm text-muted">{asset.code} · {asset.city}</p>
                <p className="font-display text-2xl font-semibold">{asset.title}</p>
                <p className="text-primary">Pedido {brl(ask)}</p>
              </div>
            </div>
          )}

          <label className="block text-sm font-semibold">
            Sua oferta
            <input
              required
              type="number"
              min={1}
              className={`${fieldClass} mt-1`}
              value={offer || ""}
              onChange={(event) => setOffer(Number(event.target.value))}
            />
          </label>

          <div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold">Leitura da mesa</span>
              <span className="text-primary">{reading.label}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-bg">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${Math.max(6, Math.min(100, reading.ratio * 100))}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-muted">{reading.tone}</p>
            {ask > 0 && offer > 0 && (
              <p className="mt-1 text-sm text-muted">
                Diferença de {brl(Math.abs(ask - offer))} ({offer >= ask ? "acima" : "abaixo"} do pedido).
              </p>
            )}
          </div>

          <label className="flex items-center gap-3 text-sm font-semibold">
            <input type="checkbox" checked={permuta} onChange={(event) => setPermuta(event.target.checked)} className="size-5 accent-primary" />
            Quero usar um veículo como parte do pagamento
          </label>
          <input required className={fieldClass} placeholder="Nome" value={nome} onChange={(event) => setNome(event.target.value)} />
          <input required className={fieldClass} placeholder="WhatsApp" value={contato} onChange={(event) => setContato(event.target.value)} />
          <textarea className={`${fieldClass} h-28 py-3`} placeholder="Condições, prazo, o que entra na permuta" value={nota} onChange={(event) => setNota(event.target.value)} />
          <Button type="submit">Enviar proposta</Button>
        </form>
      </main>
    </Frame>
  );
}
