import { createFileRoute } from "@tanstack/react-router";
import { OrderView } from "@/components/order/OrderView";
import { buildMeta } from "@/lib/seo";

export const Route = createFileRoute("/encomendar")({
  component: OrderView,
  head: () =>
    buildMeta({
      title: "Encomendar imóvel ou veículo — Corretora Fênix",
      description:
        "Não achou o que procura? Encomende um imóvel ou veículo em Feira de Santana (BA) com a Corretora Fênix.",
      path: "/encomendar",
      ogType: "website",
    }),
});
