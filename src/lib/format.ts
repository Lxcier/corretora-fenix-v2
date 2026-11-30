export function brl(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export function km(value: number) {
  return `${value.toLocaleString("pt-BR")} km`;
}
