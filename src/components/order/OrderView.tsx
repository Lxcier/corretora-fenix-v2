import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Frame } from "@/components/site/Frame";
import { Button, fieldClass } from "@/components/ui/button";
import { saveLead } from "@/lib/leads";

type Kind = "imovel" | "veiculo";

export function OrderView() {
  const navigate = useNavigate();
  const [kind, setKind] = useState<Kind>("imovel");
  const [form, setForm] = useState({
    nome: "",
    contato: "",
    cidade: "Feira de Santana",
    tipo: "casa",
    orcamento: "",
    quartos: "3",
    ano: "2020",
    km: "60000",
    detalhes: "",
  });

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <Frame>
      <main className="mx-auto max-w-3xl px-4 pt-28 pb-16">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Sob medida</p>
        <h1 className="mt-1 font-display text-5xl font-semibold text-primary">Encomendar</h1>
        <p className="mt-2 text-muted">
          Se não está na vitrine, a Fênix procura. Descreva o imóvel ou o veículo e o teto de orçamento. O retorno vem com opções reais, não com uma lista genérica.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-2">
          {(
            [
              ["imovel", "Imóvel"],
              ["veiculo", "Veículo"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setKind(value);
                set("tipo", value === "imovel" ? "casa" : "carro");
              }}
              className={`h-12 rounded-xl font-semibold ${kind === value ? "bg-primary text-on-primary" : "bg-surface"}`}
            >
              {label}
            </button>
          ))}
        </div>

        <form
          className="mt-4 space-y-3 rounded-card border border-line bg-surface p-5"
          onSubmit={(event) => {
            event.preventDefault();
            const budget = Number(form.orcamento);
            const extra =
              kind === "imovel"
                ? `${form.tipo}, ${form.quartos} quartos, ${form.cidade}`
                : `${form.tipo}, ano mínimo ${form.ano}, até ${form.km} km, ${form.cidade}`;
            saveLead({
              fluxo: "encomenda",
              titulo: kind === "imovel" ? "Encomenda de imóvel" : "Encomenda de veículo",
              detalhe: `${extra}. Orçamento ${Number.isFinite(budget) ? budget.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }) : form.orcamento}. ${form.detalhes}`.trim(),
              nome: form.nome.trim(),
              contato: form.contato.trim(),
            });
            void navigate({ to: "/confirmacao" });
          }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input required className={fieldClass} placeholder="Nome" value={form.nome} onChange={(event) => set("nome", event.target.value)} />
            <input required className={fieldClass} placeholder="WhatsApp" value={form.contato} onChange={(event) => set("contato", event.target.value)} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Tipo
              <select className={`${fieldClass} mt-1`} value={form.tipo} onChange={(event) => set("tipo", event.target.value)}>
                {kind === "imovel" ? (
                  <>
                    <option value="casa">Casa</option>
                    <option value="apartamento">Apartamento</option>
                    <option value="terreno">Terreno</option>
                    <option value="comercial">Comercial</option>
                  </>
                ) : (
                  <>
                    <option value="carro">Carro</option>
                    <option value="suv">SUV</option>
                    <option value="moto">Moto</option>
                  </>
                )}
              </select>
            </label>
            <label className="text-sm font-semibold">
              Cidade
              <input className={`${fieldClass} mt-1`} value={form.cidade} onChange={(event) => set("cidade", event.target.value)} />
            </label>
          </div>
          <label className="block text-sm font-semibold">
            Orçamento máximo (R$)
            <input required inputMode="numeric" className={`${fieldClass} mt-1`} value={form.orcamento} onChange={(event) => set("orcamento", event.target.value)} />
          </label>
          {kind === "imovel" ? (
            <label className="block text-sm font-semibold">
              Quartos mínimos
              <select className={`${fieldClass} mt-1`} value={form.quartos} onChange={(event) => set("quartos", event.target.value)}>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
              </select>
            </label>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Ano mínimo
                <input className={`${fieldClass} mt-1`} value={form.ano} onChange={(event) => set("ano", event.target.value)} />
              </label>
              <label className="text-sm font-semibold">
                Km máxima
                <input className={`${fieldClass} mt-1`} value={form.km} onChange={(event) => set("km", event.target.value)} />
              </label>
            </div>
          )}
          <textarea
            className={`${fieldClass} h-32 py-3`}
            placeholder="Detalhes: piscina, automático, aceita financiamento..."
            value={form.detalhes}
            onChange={(event) => set("detalhes", event.target.value)}
          />
          <Button type="submit">Enviar encomenda</Button>
        </form>
      </main>
    </Frame>
  );
}
