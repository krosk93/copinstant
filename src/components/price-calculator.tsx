"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/dictionaries/es";
import { formatPrice } from "@/lib/i18n";
import {
  getUnitPrice,
  type PrintColor,
  type PrintMode,
  type PrintSize,
} from "@/lib/prices";
import { Icon } from "./icons";

type Labels = Dictionary["home"]["calculator"];

export function PriceCalculator({
  lang,
  labels,
  perCopy,
  shopUrl,
}: {
  lang: string;
  labels: Labels;
  perCopy: string;
  shopUrl: string;
}) {
  const [color, setColor] = useState<PrintColor>("bw");
  const [size, setSize] = useState<PrintSize>("a4");
  const [quantity, setQuantity] = useState(50);
  const [mode, setMode] = useState<PrintMode>("web");

  const storeUnit = getUnitPrice(color, size, quantity, "store");
  const webUnit = getUnitPrice(color, size, quantity, "web");
  const unit = mode === "web" ? webUnit : storeUnit;
  const total = unit * quantity;
  const saving = Math.max(0, (storeUnit - webUnit) * quantity);

  const clamp = (value: number) =>
    Number.isFinite(value) ? Math.min(9999, Math.max(1, Math.round(value))) : 1;

  return (
    <div className="rounded-[1.75rem] border border-line bg-[#fffdf9] p-5 shadow-[0_30px_80px_-50px_rgba(21,21,15,0.5)] sm:p-7">
      <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid content-start gap-6">
          <div>
            <span className="field-label">{labels.colorLabel}</span>
            <div
              className="segmented w-full sm:w-auto"
              role="group"
              aria-label={labels.colorLabel}
            >
              <button
                type="button"
                data-active={color === "bw"}
                aria-pressed={color === "bw"}
                onClick={() => setColor("bw")}
                className="flex-1"
              >
                {labels.bwLabel}
              </button>
              <button
                type="button"
                data-active={color === "color"}
                aria-pressed={color === "color"}
                onClick={() => setColor("color")}
                className="flex-1"
              >
                {labels.colorLabel}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="field-label">{labels.sizeLabel}</span>
              <div
                className="segmented w-full"
                role="group"
                aria-label={labels.sizeLabel}
              >
                <button
                  type="button"
                  data-active={size === "a4"}
                  aria-pressed={size === "a4"}
                  onClick={() => setSize("a4")}
                  className="flex-1"
                >
                  A4
                </button>
                <button
                  type="button"
                  data-active={size === "a3"}
                  aria-pressed={size === "a3"}
                  onClick={() => setSize("a3")}
                  className="flex-1"
                >
                  A3
                </button>
              </div>
            </div>

            <div>
              <span className="field-label">{labels.modeLabel}</span>
              <div
                className="segmented w-full"
                role="group"
                aria-label={labels.modeLabel}
              >
                <button
                  type="button"
                  data-active={mode === "store"}
                  aria-pressed={mode === "store"}
                  onClick={() => setMode("store")}
                  className="flex-1"
                >
                  {labels.storeMode}
                </button>
                <button
                  type="button"
                  data-active={mode === "web"}
                  aria-pressed={mode === "web"}
                  onClick={() => setMode("web")}
                  className="flex-1"
                >
                  {labels.webMode}
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="field-label" htmlFor="print-quantity">
              {labels.quantityLabel}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => clamp(q - 1))}
                aria-label={labels.quantityLabel + " −"}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-white"
              >
                <Icon name="minus" size={16} />
              </button>
              <input
                id="print-quantity"
                type="number"
                inputMode="numeric"
                min={1}
                max={9999}
                value={quantity}
                onChange={(event) =>
                  setQuantity(clamp(Number(event.target.value)))
                }
                className="h-11 w-full rounded-full border border-line bg-white px-4 text-center font-display text-lg font-semibold tabular-nums text-ink focus:border-brand focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => clamp(q + 1))}
                aria-label={labels.quantityLabel + " +"}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-white"
              >
                <Icon name="plus" size={16} />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {labels.quantityChips.map((chip) => {
                const value = Number(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuantity(value)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      quantity === value
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-line bg-paper text-muted hover:border-ink/30 hover:text-ink"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          aria-live="polite"
          aria-atomic="true"
          className="relative flex flex-col overflow-hidden rounded-2xl bg-ink p-6 text-paper"
        >
          <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-brand/20 blur-2xl" />
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-paper/50">
            {labels.total}
          </p>
          <p className="mt-2 font-display text-[2.6rem] font-semibold leading-none tracking-[-0.01em] tabular-nums sm:text-5xl">
            {formatPrice(total, lang)}
          </p>
          <p className="mt-2 text-sm text-paper/60">
            {formatPrice(unit, lang)} {perCopy}
          </p>

          {mode === "web" && saving > 0.004 ? (
            <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-paper">
              <Icon name="check" size={14} className="text-[#7ee2a8]" />
              {labels.saving} {formatPrice(saving, lang)}
            </p>
          ) : null}

          <div className="mt-auto pt-6">
            <a
              href={shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
            >
              <Icon name="upload" size={17} />
              {labels.cta}
            </a>
            <p className="mt-3 text-[0.68rem] leading-relaxed text-paper/55">
              {labels.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
