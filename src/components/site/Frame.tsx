import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle, Scale } from "lucide-react";
import { Toaster, toast } from "sonner";
import { assets } from "@/data/catalog";
import { waLink } from "@/lib/contact";
import { usePrefs } from "@/lib/prefs";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Frame({
  overlay = false,
  children,
}: {
  overlay?: boolean;
  children: React.ReactNode;
}) {
  const compare = usePrefs((state) => state.compare);
  const hydrated = usePrefs((state) => state.hydrated);
  const [showFab, setShowFab] = useState(!overlay);

  useEffect(() => {
    void usePrefs.persist.rehydrate();
  }, []);

  useEffect(() => {
    if (!overlay) {
      setShowFab(true);
      return;
    }
    const onScroll = () => setShowFab(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const names = compare
    .map((id) => assets.find((asset) => asset.id === id)?.title)
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header overlay={overlay} />
      <div className={compare.length > 0 && hydrated ? "pb-24" : undefined}>{children}</div>
      <Footer />
      {showFab && (
        <a
          href={waLink("Olá, vim pelo site da Corretora Fênix em Feira de Santana (BA) e quero falar com um especialista.")}
          className={`fixed right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-on-primary shadow-lg hover:bg-primary-dark ${compare.length > 0 && hydrated ? "bottom-24" : "bottom-5"}`}
          aria-label="Falar no WhatsApp"
        >
          <MessageCircle className="size-7" />
        </a>
      )}
      {hydrated && compare.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
            <p className="flex items-center gap-2 text-sm">
              <Scale className="size-4 text-primary" />
              <span className="line-clamp-1">
                {compare.length} na comparação{names[0] ? `: ${names.join(" · ")}` : ""}
              </span>
            </p>
            <Link
              to="/comparar"
              className="inline-flex h-11 shrink-0 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-on-primary hover:bg-primary-dark"
            >
              Comparar
            </Link>
          </div>
        </div>
      )}
      <Toaster position="top-center" />
    </div>
  );
}

export function notifyCompare(ok: boolean) {
  if (!ok) toast("Dá para comparar até 3 ativos por vez.");
}
