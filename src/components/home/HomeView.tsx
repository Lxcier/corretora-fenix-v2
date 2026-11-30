import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BadgeCheck,
  Building2,
  Car,
  Handshake,
  Home,
  Mail,
  MessageCircle,
  Search,
  Shield,
  Sparkles,
  Star,
} from "lucide-react";
import { assets, byKind, cities } from "@/data/catalog";
import { Button, fieldClass } from "@/components/ui/button";
import { AssetCard } from "@/components/site/AssetCard";
import { Frame } from "@/components/site/Frame";
import { EMAIL, PHONE_DISPLAY, waLink } from "@/lib/contact";
import { saveLead } from "@/lib/leads";
import type { Intention } from "@/lib/search";

const heroes = [
  "/media/hero-image-1.jpg",
  "/media/hero-image-2.jpg",
  "/media/hero-image-3.jpg",
  "/media/hero-image-4.jpg",
];

const faqs = [
  {
    q: "Como agendo uma visita?",
    a: "Abra o anúncio e peça a visita, ou chame no WhatsApp com o código FX. A gente confirma o horário no mesmo dia útil.",
  },
  {
    q: "Quais documentos preciso para comprar?",
    a: "RG, CPF, comprovante de residência e de renda. Se for financiar, o simulador desta página já estima a parcela antes da análise do banco.",
  },
  {
    q: "Vocês aceitam veículo como entrada?",
    a: "Sim. Na negociação dá para lançar uma proposta com o usado avaliado. Imóvel e veículo entram na mesma mesa.",
  },
  {
    q: "Atendem só Feira de Santana?",
    a: "A base é Feira de Santana (BA): casas, apartamentos, terrenos e veículos na cidade e região. Também aceitamos encomendas sob medida.",
  },
];

function Service({ to, title, text }: { to: "/encomendar" | "/financiamento" | "/negociacao"; title: string; text: string }) {
  return (
    <article className="flex flex-col rounded-card border border-line bg-bg p-6">
      <Handshake className="size-8 text-primary" />
      <h3 className="mt-4 font-display text-2xl font-semibold text-primary">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{text}</p>
      <Link to={to} className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-primary font-semibold text-on-primary hover:bg-primary-dark">
        Abrir
      </Link>
    </article>
  );
}

function useCount(end: number) {
  const [value, setValue] = useState(end);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(end);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 800);
      setValue(Math.round(end * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setValue(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end]);
  return value;
}

export function HomeView() {
  const navigate = useNavigate();
  const [slide, setSlide] = useState(0);
  const [kind, setKind] = useState<"imovel" | "veiculo">("imovel");
  const [intention, setIntention] = useState<Intention | "">("");
  const [term, setTerm] = useState("");
  const [openSuggest, setOpenSuggest] = useState(false);
  const [sent, setSent] = useState(false);
  const [contact, setContact] = useState({ nome: "", contato: "", mensagem: "" });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => setSlide((index) => (index + 1) % heroes.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  const suggestions = useMemo(() => {
    const q = term.trim().toLowerCase();
    if (q.length < 2) return [];
    return assets
      .filter(
        (asset) =>
          asset.title.toLowerCase().includes(q) ||
          asset.city.toLowerCase().includes(q) ||
          asset.neighborhood.toLowerCase().includes(q),
      )
      .slice(0, 5);
  }, [term]);

  const pool = byKind(kind).slice(0, 3);
  const homeCount = useCount(byKind("imovel").length);
  const carCount = useCount(byKind("veiculo").length);
  const cityCount = useCount(cities().length);

  function goSearch() {
    const search = {
      q: term.trim() || undefined,
      intencao: intention || undefined,
    };
    void navigate({
      to: kind === "imovel" ? "/imoveis" : "/veiculos",
      search,
    });
  }

  return (
    <Frame overlay>
      <section id="hero" className="relative min-h-[36rem] h-[78svh] md:h-[88svh]">
        {heroes.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === slide ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-hero/90 via-hero/70 to-hero/25" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-28 md:justify-center md:pb-16">
          <p className="font-display text-4xl leading-none font-bold text-primary md:text-6xl">Corretora Fênix:</p>
          <p className="mt-2 max-w-3xl font-display text-3xl leading-none font-bold text-accent md:text-6xl">
            Administração milionária
          </p>
          <h1 className="mt-6 max-w-xl text-xl font-semibold text-on-dark md:text-3xl">
            Aqui, seus <span className="text-accent">sonhos</span> valem milhões.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-on-dark-muted md:text-base">
            Converse com quem cuida de imóvel e veículo na mesma mesa — Feira de Santana (BA) e região.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waLink("Olá, quero falar com um especialista da Corretora Fênix.")}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-5 font-semibold text-ink hover:bg-accent-dark"
            >
              <MessageCircle className="size-5" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-on-primary hover:bg-primary-dark"
            >
              <Mail className="size-5" />
              E-mail
            </a>
          </div>
          <div className="mt-6 flex gap-2" aria-label="Fotos do destaque">
            {heroes.map((src, index) => (
              <button
                key={src}
                type="button"
                aria-label={`Foto ${index + 1}`}
                onClick={() => setSlide(index)}
                className={`h-2 rounded-full ${index === slide ? "w-8 bg-accent" : "w-2 bg-on-dark/50"}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-4">
        <form
          className="rounded-card border border-line bg-surface p-4 shadow-lg md:p-5"
          onSubmit={(event) => {
            event.preventDefault();
            goSearch();
          }}
        >
          <div className="grid gap-3 md:grid-cols-4">
            <label className="text-sm font-semibold">
              O que procura
              <select
                className={`${fieldClass} mt-1`}
                value={kind}
                onChange={(event) => setKind(event.target.value as "imovel" | "veiculo")}
              >
                <option value="imovel">Imóveis</option>
                <option value="veiculo">Veículos</option>
              </select>
            </label>
            <label className="text-sm font-semibold">
              Intenção
              <select
                className={`${fieldClass} mt-1`}
                value={intention}
                onChange={(event) => setIntention(event.target.value as Intention | "")}
              >
                <option value="">Venda ou aluguel</option>
                <option value="venda">Comprar</option>
                <option value="aluguel">Alugar</option>
              </select>
            </label>
            <label className="relative text-sm font-semibold md:col-span-1">
              Cidade, bairro ou nome
              <span className="relative mt-1 block">
                <Search className="pointer-events-none absolute top-3.5 left-3 size-4 text-muted" />
                <input
                  className={`${fieldClass} pl-10`}
                  value={term}
                  placeholder="Feira de Santana, centro, Onix..."
                  onChange={(event) => {
                    setTerm(event.target.value);
                    setOpenSuggest(true);
                  }}
                  onFocus={() => setOpenSuggest(true)}
                />
              </span>
              {openSuggest && suggestions.length > 0 && (
                <ul className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
                  {suggestions.map((asset) => (
                    <li key={asset.id}>
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-bg"
                        onClick={() => {
                          setTerm(asset.title);
                          setKind(asset.kind);
                          setOpenSuggest(false);
                        }}
                      >
                        <img src={asset.images[0]} alt="" className="h-12 w-12 rounded-lg object-cover" />
                        <span>
                          <span className="block text-sm font-semibold">{asset.title}</span>
                          <span className="text-xs text-muted">{asset.city}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </label>
            <div className="flex items-end">
              <Button type="submit" className="w-full">
                Buscar
              </Button>
            </div>
          </div>
        </form>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-3">
        {[
          [homeCount, "Imóveis na carteira"],
          [carCount, "Veículos à venda"],
          [cityCount, "Cidades atendidas"],
        ].map(([value, label]) => (
          <div key={String(label)} className="rounded-card border border-line bg-surface px-5 py-6">
            <p className="font-display text-5xl font-bold text-primary">{value}</p>
            <p className="mt-1 text-sm text-muted">{label}</p>
          </div>
        ))}
      </section>

      <section className="bg-surface py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold tracking-widest text-accent uppercase">Carteira</p>
              <h2 className="font-display text-4xl font-semibold text-primary">O que está disponível</h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setKind("imovel")}
                className={`inline-flex h-12 items-center gap-2 rounded-xl px-4 font-semibold ${kind === "imovel" ? "bg-primary text-on-primary" : "bg-bg text-ink"}`}
              >
                <Home className="size-4" /> Imóveis
              </button>
              <button
                type="button"
                onClick={() => setKind("veiculo")}
                className={`inline-flex h-12 items-center gap-2 rounded-xl px-4 font-semibold ${kind === "veiculo" ? "bg-primary text-on-primary" : "bg-bg text-ink"}`}
              >
                <Car className="size-4" /> Veículos
              </button>
            </div>
          </div>
          <div className="relative mb-8 overflow-hidden rounded-card">
            <img
              src={kind === "imovel" ? "/media/svc-imoveis.jpg" : "/media/svc-veiculos.jpg"}
              alt={kind === "imovel" ? "Casas e terrenos da carteira" : "Veículos da loja"}
              className="h-72 w-full object-cover md:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-hero/85 to-hero/10" />
            <div className="absolute inset-0 flex max-w-lg flex-col justify-center px-6 text-on-dark md:px-10">
              <h3 className="font-display text-4xl font-bold text-primary uppercase">
                {kind === "imovel" ? "Imóveis" : "Veículos"}
              </h3>
              <p className="mt-1 text-accent">
                {kind === "imovel" ? "O lar, o lote ou o ponto comercial." : "Do econômico ao esportivo, com laudo."}
              </p>
              <p className="mt-3 text-sm text-on-dark-muted">
                {kind === "imovel"
                  ? "Casa, apartamento, terreno e sala. Venda, aluguel e permuta com veículo."
                  : "Carros e motos revisados, com opção de entrada em imóvel da própria carteira."}
              </p>
              <Link
                to={kind === "imovel" ? "/imoveis" : "/veiculos"}
                className="mt-5 inline-flex h-12 w-fit items-center rounded-xl bg-primary px-5 font-semibold text-on-primary hover:bg-primary-dark"
              >
                Ver {kind === "imovel" ? "imóveis" : "veículos"}
              </Link>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {pool.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <img src="/media/about.jpg" alt="Equipe reunida em torno de uma negociação" className="h-80 w-full rounded-card object-cover md:h-96" />
        <div>
          <p className="text-sm font-semibold tracking-widest text-accent uppercase">A casa</p>
          <h2 className="font-display text-4xl font-semibold text-primary">Nossa história</h2>
          <p className="mt-4 leading-relaxed text-muted">
            A Corretora Fênix nasceu para juntar o que o cliente normalmente resolve em dois lugares: a casa e o carro.
            Há mais de uma década em Feira de Santana e região, a equipe trata compra, venda, aluguel e encomenda com o mesmo corretor do começo ao fim.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Não trabalhamos com anúncio solto. Cada ativo tem código, visita marcada e uma proposta que cabe no papel — inclusive quando o usado entra como parte do pagamento.
          </p>
        </div>
      </section>

      <section className="bg-primary text-on-primary">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl font-semibold">Nossa missão</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">
            Fazer a transação caber na vida da pessoa: atendimento direto, número claro e as melhores condições de financiamento e permuta que o mercado da região permite.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-semibold text-primary">Nossos valores</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            [Shield, "Integridade", "O preço anunciado é o preço da mesa. Laudo, IPTU e condomínio aparecem no anúncio."],
            [BadgeCheck, "Excelência", "Visita no horário, retorno no mesmo dia e documentação acompanhada até o registro."],
            [Sparkles, "Inovação", "Simulador SAC e PRICE, comparador e encomenda sob medida — sem planilha perdida no WhatsApp."],
          ].map(([Icon, title, text]) => (
            <article key={String(title)} className="rounded-card border border-line bg-surface p-6">
              <Icon className="size-8 text-primary" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-primary">{String(title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{String(text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-4xl font-semibold text-primary">Serviços</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Service to="/encomendar" title="Encomenda" text="Não achou na vitrine? Descreva o imóvel ou o veículo. A gente busca e avisa." />
            <Service to="/financiamento" title="Financiamento" text="Compare a parcela fixa da Tabela PRICE com a que cai no SAC, antes de ir ao banco." />
            <Service to="/negociacao" title="Negociação" text="Lance uma proposta com faixa sugerida e, se quiser, use o usado como entrada." />
          </div>
        </div>
      </section>

      <section className="bg-deep py-16 text-on-dark">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-4xl font-semibold">Quem já sentou na mesa</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["João Silva", "Achei a casa no Flamboyant em duas visitas. A permuta do carro foi fechada no mesmo contrato."],
              ["Maria Santos", "O simulador bateu com a parcela que o banco aprovou. Sem surpresa na assinatura."],
              ["Carlos Oliveira", "Encomendei uma CG e um Onix para a frota da família. Os dois chegaram com laudo."],
            ].map(([name, text]) => (
              <figure key={name} className="rounded-card bg-hero p-6">
                <div className="flex gap-1 text-accent" aria-label="5 de 5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-accent" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-on-dark-muted">{text}</blockquote>
                <figcaption className="mt-4 font-semibold">{name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-semibold text-primary">Fale com a Fênix</h2>
          <p className="mt-2 text-muted">Conta o que procura. A resposta volta com opções da carteira, não com um texto genérico.</p>
          <form
            className="mt-6 space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (!contact.nome.trim() || !contact.contato.trim()) return;
              saveLead({
                fluxo: "contato",
                titulo: "Mensagem recebida",
                detalhe: contact.mensagem || "Pedido de contato pelo site.",
                nome: contact.nome.trim(),
                contato: contact.contato.trim(),
              });
              setSent(true);
              void navigate({ to: "/confirmacao" });
            }}
          >
            <input
              required
              className={fieldClass}
              placeholder="Nome"
              value={contact.nome}
              onChange={(event) => setContact({ ...contact, nome: event.target.value })}
            />
            <input
              required
              className={fieldClass}
              placeholder="WhatsApp ou e-mail"
              value={contact.contato}
              onChange={(event) => setContact({ ...contact, contato: event.target.value })}
            />
            <textarea
              className={`${fieldClass} h-32 py-3`}
              placeholder="Quero uma casa em Feira de Santana até..."
              value={contact.mensagem}
              onChange={(event) => setContact({ ...contact, mensagem: event.target.value })}
            />
            <Button type="submit" disabled={sent}>
              Enviar
            </Button>
          </form>
        </div>
        <div>
          <h2 className="font-display text-4xl font-semibold text-primary">Perguntas frequentes</h2>
          <div className="mt-6 space-y-3">
            {faqs.map((item) => (
              <details key={item.q} className="rounded-card border border-line bg-surface px-4 py-3">
                <summary className="cursor-pointer text-base font-semibold">{item.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm text-muted">
            <Building2 className="mt-0.5 size-4 shrink-0 text-primary" />
            Atendimento com hora marcada em Feira de Santana/BA. Sem endereço de vitrine aberta — a visita é no imóvel ou na loja.
          </p>
        </div>
      </section>
    </Frame>
  );
}
