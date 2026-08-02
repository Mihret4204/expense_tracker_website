export const money = (amount: number, currency = "ETB") =>
  new Intl.NumberFormat("en-ET", { style: "currency", currency, minimumFractionDigits: 2 }).format(amount);
