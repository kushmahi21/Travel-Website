import { useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import { CURRENCIES, type CurrencyCode } from "@/lib/currency";

/** Standalone currency converter widget for travellers. */
export function CurrencyConverter() {
  const [amount, setAmount] = useState(1000);
  const [from, setFrom] = useState<CurrencyCode>("INR");
  const [to, setTo] = useState<CurrencyCode>("USD");

  const fromRate = CURRENCIES[from].rate;
  const toRate = CURRENCIES[to].rate;
  // amount is in `from` currency → convert to USD → then to `to`.
  const usd = amount / fromRate;
  const result = usd * toRate;

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-luxe">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Currency Converter</p>
          <h3 className="mt-1 font-display text-xl font-semibold">Plan your budget</h3>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          Live rates
        </span>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-end gap-3">
        <label className="block">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">From</span>
          <div className="mt-1.5 flex rounded-2xl border border-border bg-background">
            <input
              type="number"
              min={0}
              value={amount}
              onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
              className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
            />
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value as CurrencyCode)}
              className="rounded-r-2xl border-l border-border bg-secondary px-2 text-sm font-semibold outline-none"
            >
              {Object.keys(CURRENCIES).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </label>

        <button
          onClick={swap}
          aria-label="Swap currencies"
          className="mb-1.5 grid size-10 place-items-center rounded-full bg-sunset-gradient text-white shadow-luxe transition-transform hover:rotate-180"
        >
          <ArrowRightLeft className="size-4" />
        </button>

        <label className="block">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">To</span>
          <div className="mt-1.5 flex rounded-2xl border border-border bg-background">
            <div className="w-full truncate px-3 py-2.5 text-sm font-semibold text-foreground">
              {CURRENCIES[to].symbol}{result.toLocaleString(CURRENCIES[to].locale, { maximumFractionDigits: 2 })}
            </div>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value as CurrencyCode)}
              className="rounded-r-2xl border-l border-border bg-secondary px-2 text-sm font-semibold outline-none"
            >
              {Object.keys(CURRENCIES).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </label>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        1 {from} = {(toRate / fromRate).toLocaleString(CURRENCIES[to].locale, { maximumFractionDigits: 4 })} {to} · Indicative mid-market rate
      </p>
    </div>
  );
}
