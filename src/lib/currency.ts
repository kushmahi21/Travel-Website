// USD → INR conversion helpers. Package prices are stored in USD.
export const USD_TO_INR = 83;

export const CURRENCIES = {
  INR: { symbol: "₹", rate: 83, locale: "en-IN" as const },
  USD: { symbol: "$", rate: 1, locale: "en-US" as const },
  EUR: { symbol: "€", rate: 0.92, locale: "de-DE" as const },
  GBP: { symbol: "£", rate: 0.79, locale: "en-GB" as const },
  AED: { symbol: "د.إ ", rate: 3.67, locale: "en-AE" as const },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;

export function formatINR(usd: number): string {
  return `₹${Math.round(usd * USD_TO_INR).toLocaleString("en-IN")}`;
}

export function convert(usd: number, code: CurrencyCode): string {
  const c = CURRENCIES[code];
  const value = usd * c.rate;
  return `${c.symbol}${Math.round(value).toLocaleString(c.locale)}`;
}
