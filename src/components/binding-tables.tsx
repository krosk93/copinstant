import type { Dictionary } from "@/lib/dictionaries/es";
import { formatPrice } from "@/lib/i18n";
import { spiralPrices, thermalPrices } from "@/lib/prices";

export function BindingTables({
  lang,
  labels,
}: {
  lang: string;
  labels: Dictionary["binding"]["priceTable"];
}) {
  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-line bg-[#fffdf9]">
          <div className="border-b border-line bg-paper-2/50 px-5 py-4">
            <h3 className="font-display text-lg font-semibold tracking-[-0.01em] sm:text-xl">
              {labels.spiralTitle}
            </h3>
          </div>
          <div className="max-h-[26rem] overflow-auto">
            <table className="table-clean min-w-[26rem]">
              <thead className="sticky top-0 z-10 bg-[#fffdf9] shadow-[0_1px_0_var(--color-line)]">
                <tr>
                  <th>{labels.coils}</th>
                  <th>{labels.sheets}</th>
                  <th className="!text-right">{labels.sameDay}</th>
                  <th className="!text-right">{labels.nextDay}</th>
                </tr>
              </thead>
              <tbody>
                {spiralPrices.map((row) => (
                  <tr key={row.coils}>
                    <td className="font-medium tabular-nums">{row.coils}</td>
                    <td className="tabular-nums text-muted">{row.sheets}</td>
                    <td className="text-right tabular-nums">
                      {formatPrice(row.sameDay, lang)}
                    </td>
                    <td className="text-right font-semibold tabular-nums text-brand">
                      {formatPrice(row.nextDay, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-[#fffdf9]">
          <div className="border-b border-line bg-paper-2/50 px-5 py-4">
            <h3 className="font-display text-lg font-semibold tracking-[-0.01em] sm:text-xl">
              {labels.thermalTitle}
            </h3>
          </div>
          <div className="max-h-[26rem] overflow-auto">
            <table className="table-clean min-w-[26rem]">
              <thead className="sticky top-0 z-10 bg-[#fffdf9] shadow-[0_1px_0_var(--color-line)]">
                <tr>
                  <th>{labels.count}</th>
                  <th>{labels.sheets}</th>
                  <th className="!text-right">{labels.sameDay}</th>
                  <th className="!text-right">{labels.nextDay}</th>
                </tr>
              </thead>
              <tbody>
                {thermalPrices.map((row) => (
                  <tr key={row.count}>
                    <td className="font-medium tabular-nums">{row.count}</td>
                    <td className="tabular-nums text-muted">{row.sheets}</td>
                    <td className="text-right tabular-nums">
                      {formatPrice(row.sameDay, lang)}
                    </td>
                    <td className="text-right font-semibold tabular-nums text-brand">
                      {formatPrice(row.nextDay, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">{labels.note}</p>
    </div>
  );
}
