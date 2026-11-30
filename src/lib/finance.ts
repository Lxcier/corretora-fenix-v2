export type System = "price" | "sac";

export type Installment = {
  month: number;
  payment: number;
  interest: number;
  amort: number;
  balance: number;
};

export function monthlyRate(annualPercent: number) {
  if (annualPercent <= 0) return 0;
  return Math.pow(1 + annualPercent / 100, 1 / 12) - 1;
}

export function buildSchedule(
  principal: number,
  annualPercent: number,
  months: number,
  system: System,
): Installment[] {
  if (principal <= 0 || months <= 0) return [];
  const i = monthlyRate(annualPercent);
  const rows: Installment[] = [];

  if (system === "price") {
    const pmt =
      i === 0
        ? principal / months
        : (principal * i * Math.pow(1 + i, months)) /
          (Math.pow(1 + i, months) - 1);
    let balance = principal;
    for (let month = 1; month <= months; month++) {
      const interest = balance * i;
      const amort = Math.min(Math.max(pmt - interest, 0), balance);
      balance = Math.max(0, balance - amort);
      rows.push({ month, payment: amort + interest, interest, amort, balance });
    }
    return rows;
  }

  const amort = principal / months;
  let balance = principal;
  for (let month = 1; month <= months; month++) {
    const interest = balance * i;
    const payment = amort + interest;
    balance = Math.max(0, balance - amort);
    rows.push({ month, payment, interest, amort, balance });
  }
  return rows;
}

export function sampleSchedule(rows: Installment[], points = 18) {
  if (rows.length <= points) return rows;
  const step = (rows.length - 1) / (points - 1);
  const out: Installment[] = [];
  for (let i = 0; i < points; i++) {
    out.push(rows[Math.round(i * step)]!);
  }
  return out;
}

export function totals(rows: Installment[], principal: number) {
  const paid = rows.reduce((sum, row) => sum + row.payment, 0);
  return { paid, interest: Math.max(0, paid - principal) };
}
