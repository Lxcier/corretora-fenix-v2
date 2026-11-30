import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { assets, getAsset } from "@/data/catalog";
import { Frame } from "@/components/site/Frame";
import { Button, fieldClass } from "@/components/ui/button";
import { brl } from "@/lib/format";
import { buildSchedule, sampleSchedule, totals, type System } from "@/lib/finance";
import { saveLead } from "@/lib/leads";

export function FinanceView({ assetId }: { assetId?: string }) {
  const linked = assetId ? getAsset(assetId) : undefined;
  const navigate = useNavigate();
  const [price, setPrice] = useState(linked?.price ?? 650000);
  const [down, setDown] = useState(20);
  const [months, setMonths] = useState(linked?.kind === "veiculo" ? 48 : 360);
  const [annual, setAnnual] = useState(linked?.kind === "veiculo" ? 1.79 * 12 : 10.49);
  const [system, setSystem] = useState<System>("price");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");

  const principal = Math.max(0, price - price * (down / 100));
  const priceRows = useMemo(() => buildSchedule(principal, annual, months, "price"), [principal, annual, months]);
  const sacRows = useMemo(() => buildSchedule(principal, annual, months, "sac"), [principal, annual, months]);
  const active = system === "price" ? priceRows : sacRows;
  const chart = sampleSchedule(active).map((row) => ({
    mes: row.month,
    parcela: Math.round(row.payment),
    juros: Math.round(row.interest),
  }));
  const sum = totals(active, principal);
  const other = system === "price" ? sacRows : priceRows;

  return (
    <Frame>
      <main className="mx-auto max-w-6xl px-4 pt-28 pb-16">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Simulador</p>
        <h1 className="mt-1 font-display text-5xl font-semibold text-primary">Financiamento</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Compare a parcela fixa da Tabela PRICE com a parcela que diminui no SAC. A taxa é uma estimativa de mesa — o banco confirma na análise.
          {linked ? ` Simulando ${linked.title}.` : ""}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <form
            className="space-y-4 rounded-card border border-line bg-surface p-5"
            onSubmit={(event) => {
              event.preventDefault();
              const first = active[0];
              saveLead({
                fluxo: "simulacao",
                titulo: "Simulação guardada",
                detalhe: `${linked ? linked.code + " · " : ""}${brl(price)}, entrada ${down}%, ${months} meses, ${annual.toFixed(2)}% a.a., ${system.toUpperCase()}. 1ª parcela ${first ? brl(first.payment) : "—"}.`,
                nome: nome.trim() || undefined,
                contato: contato.trim() || undefined,
              });
              void navigate({ to: "/confirmacao" });
            }}
          >
            <label className="block text-sm font-semibold">
              Usar um anúncio
              <select
                className={`${fieldClass} mt-1`}
                value={linked?.id ?? ""}
                onChange={(event) => {
                  const id = event.target.value;
                  const next = id ? getAsset(id) : undefined;
                  if (next) {
                    setPrice(next.price);
                    setMonths(next.kind === "veiculo" ? 48 : 360);
                    setAnnual(next.kind === "veiculo" ? 21.48 : 10.49);
                  }
                  void navigate({
                    to: "/financiamento",
                    search: { ativo: id || undefined },
                    replace: true,
                  });
                }}
              >
                <option value="">Valor livre</option>
                {assets.map((asset) => (
                  <option key={asset.id} value={asset.id}>
                    {asset.title}
                  </option>
                ))}
              </select>
            </label>
            <Field label="Valor do bem" value={price} min={20000} max={5000000} step={5000} onChange={setPrice} format={brl} />
            <Field label="Entrada" value={down} min={0} max={80} step={5} onChange={setDown} format={(value) => `${value}% · ${brl(price * (value / 100))}`} />
            <Field label="Prazo" value={months} min={12} max={420} step={12} onChange={setMonths} format={(value) => `${value} meses`} />
            <Field label="Taxa ao ano" value={annual} min={6} max={36} step={0.1} onChange={setAnnual} format={(value) => `${value.toFixed(2)}% a.a.`} />
            <div className="grid grid-cols-2 gap-2">
              {(["price", "sac"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSystem(item)}
                  className={`h-12 rounded-xl font-semibold uppercase ${system === item ? "bg-primary text-on-primary" : "bg-bg"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <p className="text-sm text-muted">
              {system === "price"
                ? "PRICE: a parcela fica praticamente estável. Você paga mais juros no começo."
                : "SAC: a amortização é constante e a parcela começa mais alta, depois cai."}
            </p>
            <input className={fieldClass} placeholder="Nome (opcional)" value={nome} onChange={(event) => setNome(event.target.value)} />
            <input className={fieldClass} placeholder="WhatsApp para a mesa retornar" value={contato} onChange={(event) => setContato(event.target.value)} />
            <Button type="submit" className="w-full">Guardar simulação</Button>
          </form>

          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <Stat label="Financiado" value={brl(principal)} />
              <Stat label="1ª parcela" value={active[0] ? brl(active[0].payment) : "—"} />
              <Stat label="Juros no período" value={brl(sum.interest)} />
            </div>
            <div className="rounded-card border border-line bg-surface p-4">
              <div className="mb-3 flex items-end justify-between">
                <h2 className="font-display text-2xl font-semibold">Parcela ao longo do prazo</h2>
                <p className="text-sm text-muted">
                  Última {active.at(-1) ? brl(active.at(-1)!.payment) : "—"}
                </p>
              </div>
              <div className="h-64">
                {ready && (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chart}>
                      <CartesianGrid stroke="var(--color-line)" vertical={false} />
                      <XAxis dataKey="mes" tick={{ fill: "var(--color-muted)", fontSize: 12 }} />
                      <YAxis tick={{ fill: "var(--color-muted)", fontSize: 12 }} width={64} />
                      <Tooltip formatter={(value) => brl(Number(value))} labelFormatter={(label) => `Mês ${label}`} />
                      <Area type="monotone" dataKey="parcela" name="Parcela" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.18} />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
            <div className="rounded-card border border-line bg-bg p-4 text-sm">
              <p>
                No outro sistema ({system === "price" ? "SAC" : "PRICE"}) a primeira parcela seria{" "}
                <strong>{other[0] ? brl(other[0].payment) : "—"}</strong> e a última{" "}
                <strong>{other.at(-1) ? brl(other.at(-1)!.payment) : "—"}</strong>. Total pago neste cenário: {brl(sum.paid)}.
              </p>
            </div>
          </div>
        </div>
      </main>
    </Frame>
  );
}

function Field({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
}) {
  return (
    <label className="block text-sm font-semibold">
      <span className="flex justify-between gap-3">
        {label}
        <span className="font-medium text-primary">{format(value)}</span>
      </span>
      <input
        className="mt-2 w-full accent-primary"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-card border border-line bg-surface p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold">{value}</p>
    </div>
  );
}
