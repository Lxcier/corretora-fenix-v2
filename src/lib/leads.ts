export type Lead = {
  fluxo: "contato" | "visita" | "proposta" | "encomenda" | "simulacao";
  titulo: string;
  detalhe: string;
  nome?: string;
  contato?: string;
};

const KEY = "fenix-lead";

export function saveLead(lead: Lead) {
  sessionStorage.setItem(KEY, JSON.stringify(lead));
}

export function readLead(): Lead | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Lead;
  } catch {
    return null;
  }
}
