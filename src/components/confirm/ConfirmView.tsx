import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Frame } from "@/components/site/Frame";
import { readLead, type Lead } from "@/lib/leads";
import { PHONE_DISPLAY, waLink } from "@/lib/contact";

const titles: Record<Lead["fluxo"], string> = {
  contato: "Mensagem anotada",
  visita: "Visita pedida",
  proposta: "Proposta na mesa",
  encomenda: "Encomenda registrada",
  simulacao: "Simulação guardada",
};

export function ConfirmView() {
  const [lead, setLead] = useState<Lead | null>(null);
  useEffect(() => {
    setLead(readLead());
  }, []);

  const headline = lead ? titles[lead.fluxo] : "Recebido";

  return (
    <Frame>
      <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-4 pt-24 pb-16">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Corretora Fênix</p>
        <h1 className="mt-2 font-display text-5xl font-semibold text-primary">{headline}</h1>
        <p className="mt-4 text-muted">
          {lead?.nome ? `${lead.nome}, a equipe retorna em ` : "A equipe retorna em "}
          <strong className="text-ink">{lead?.contato || PHONE_DISPLAY}</strong> no horário comercial.
          Isto fica só neste navegador — nada é publicado.
        </p>
        {lead && (
          <div className="mt-6 rounded-card border border-line bg-surface p-5">
            <p className="font-semibold">{lead.titulo}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{lead.detalhe}</p>
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/" className="inline-flex h-12 items-center rounded-xl bg-primary px-5 font-semibold text-on-primary">
            Voltar ao início
          </Link>
          <a
            href={waLink(lead ? `${lead.titulo}. ${lead.detalhe}` : "Olá, acabei de enviar um pedido pelo site.")}
            className="inline-flex h-12 items-center rounded-xl bg-accent px-5 font-semibold text-ink"
          >
            Abrir WhatsApp
          </a>
        </div>
      </main>
    </Frame>
  );
}
