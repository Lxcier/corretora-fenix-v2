import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Scale, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { usePrefs } from "@/lib/prefs";

const links = [
  { to: "/imoveis", label: "Imóveis" },
  { to: "/veiculos", label: "Veículos" },
  { to: "/financiamento", label: "Financiamento" },
  { to: "/negociacao", label: "Negociação" },
  { to: "/encomendar", label: "Encomendar" },
] as const;

export function Header({ overlay = false }: { overlay?: boolean }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const favorites = usePrefs((state) => state.favorites.length);
  const compare = usePrefs((state) => state.compare.length);
  const hydrated = usePrefs((state) => state.hydrated);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = !overlay || scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid ? "bg-hero/95 text-on-dark shadow-lg backdrop-blur" : "bg-transparent text-on-dark",
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="shrink-0" aria-label="Corretora Fênix, início">
          <img src="/brand/logo.png" alt="Corretora Fênix" className="h-14 w-auto md:h-16" />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Principal">
          {links.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "border-b-2 border-transparent pb-1 text-sm font-semibold tracking-wide uppercase hover:border-accent hover:text-accent",
                  active && "border-accent text-accent",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/comparar"
            className="relative grid h-11 w-11 place-items-center rounded-full hover:text-accent"
            aria-label="Comparar ativos"
          >
            <Scale className="size-5" />
            {hydrated && compare > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-ink">
                {compare}
              </span>
            )}
          </Link>
          <Link
            to="/favoritos"
            className="relative grid h-11 w-11 place-items-center rounded-full hover:text-accent"
            aria-label="Favoritos"
          >
            <Heart className="size-5" />
            {hydrated && favorites > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold text-on-primary">
                {favorites}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-hero px-4 py-4 lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="block border-b border-white/10 py-4 text-lg font-semibold tracking-wide uppercase"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/favoritos" className="block py-4 text-lg font-semibold tracking-wide uppercase">
                Favoritos
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
