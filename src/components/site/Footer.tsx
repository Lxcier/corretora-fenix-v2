import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { assets } from "@/data/catalog";
import { EMAIL, PHONE_DISPLAY, waLink } from "@/lib/contact";

const quick = [
  { to: "/", label: "Início" },
  { to: "/imoveis", label: "Imóveis" },
  { to: "/veiculos", label: "Veículos" },
  { to: "/financiamento", label: "Financiamento" },
  { to: "/negociacao", label: "Negociação" },
  { to: "/encomendar", label: "Encomendar" },
] as const;

export function Footer() {
  const homes = assets.filter((asset) => asset.kind === "imovel" && asset.highlight).slice(0, 3);
  const cars = assets.filter((asset) => asset.kind === "veiculo" && asset.highlight).slice(0, 3);

  return (
    <footer className="bg-deep text-on-dark">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-semibold">
            Corretora <span className="text-accent">Fênix</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">
            Imóveis e veículos em Feira de Santana (BA). Administração direta, do primeiro contato à escritura.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={waLink("Olá, vim pelo site da Corretora Fênix.")}
              className="grid h-11 w-11 place-items-center rounded-full bg-primary text-on-primary hover:bg-primary-dark"
              aria-label="WhatsApp"
            >
              <MessageCircle className="size-5" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:border-accent hover:text-accent"
              aria-label="E-mail"
            >
              <Mail className="size-5" />
            </a>
          </div>
          <p className="mt-4 text-sm text-on-dark-muted">{PHONE_DISPLAY}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">Links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {quick.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-on-dark-muted hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">Imóveis</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {homes.map((asset) => (
              <li key={asset.id}>
                <Link to="/ativo/$id" params={{ id: asset.id }} className="text-on-dark-muted hover:text-accent">
                  {asset.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">Veículos</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {cars.map((asset) => (
              <li key={asset.id}>
                <Link to="/ativo/$id" params={{ id: asset.id }} className="text-on-dark-muted hover:text-accent">
                  {asset.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-on-dark-muted">
        © {new Date().getFullYear()} Corretora Fênix · Feira de Santana/BA.
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-4 sm:flex-row">
          <img src="/brand/cier-logo.png" alt="CIER — Sites, Identidade Visual e Interfaces" className="h-8 w-auto object-contain brightness-0 invert" />
          <p className="text-sm text-on-dark-muted">
            Criado por <span className="font-semibold text-on-dark">CIER</span> — Sites, Identidade Visual e Interfaces
          </p>
        </div>
      </div>
    </footer>
  );
}
