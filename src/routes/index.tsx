import { createFileRoute } from "@tanstack/react-router";
import { HomeView } from "@/components/home/HomeView";
import { buildMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: HomeView,
  head: () =>
    buildMeta({
      title: "Corretora Fênix — Imóveis e veículos em Feira de Santana (BA)",
      description:
        "Corretora Fênix: imóveis e veículos em Feira de Santana (BA). Casas, apartamentos, terrenos e veículos à venda e para aluguel. Busca, financiamento SAC e PRICE, negociação e encomenda.",
      path: "/",
      ogType: "website",
    }),
});
