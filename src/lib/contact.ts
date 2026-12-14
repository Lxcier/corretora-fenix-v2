export const PHONE_DISPLAY = "(11) 92556-0109";
export const PHONE_WA = "5511925560109";
export const EMAIL = "cier.techdev@gmail.com";

export function waLink(text: string) {
  return `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`;
}

type AssetForContact = {
  title: string;
  code: string;
  neighborhood: string;
  city: string;
  state: string;
  kind: "imovel" | "veiculo";
  price: number;
  rentPrice?: number;
  forRent?: boolean;
};

export function assetWhatsAppMessage(asset: AssetForContact) {
  const brl = (v: number) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  const priceLine =
    asset.forRent && asset.rentPrice
      ? `${brl(asset.price)} (aluguel ${brl(asset.rentPrice)}/mês)`
      : brl(asset.price);
  const tipo = asset.kind === "imovel" ? "imóvel" : "veículo";
  return (
    `Olá! Vi o ${tipo} ${asset.title} (${asset.code}) — ` +
    `${asset.neighborhood}, ${asset.city}/${asset.state} — anunciado por ${priceLine}. ` +
    `Quero contratar/alugar e gostaria de mais informações.`
  );
}

export function waForAsset(asset: AssetForContact) {
  return waLink(assetWhatsAppMessage(asset));
}

export const GENERIC_WHATSAPP_MESSAGE =
  "Olá, vim pelo site da Corretora Fênix em Feira de Santana (BA) e quero falar com um especialista.";
