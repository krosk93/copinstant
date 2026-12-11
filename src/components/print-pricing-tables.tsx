import { formatPrice } from "@/lib/i18n";
import { printPrices } from "@/lib/prices";

export function PrintPricingTables({
  lang,
  copiesLabel,
  storeLabel,
  webLabel,
  note,
}: {
  lang: string;
  copiesLabel: string;
  storeLabel: string;
  webLabel: string;
  note: string;
}) {
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-2">
        {printPrices.map((table) => (
          <div
            key={table.id}
            className="overflow-hidden rounded-2xl border border-line bg-[#fffdf9]"
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-line bg-paper-2/50 px-5 py-4">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-[-0.01em] sm:text-xl">
                  {table.title[lang as "es" | "en"]}
                </h3>
                <p className="mt-0.5 text-xs text-muted sm:text-sm">
                  {table.subtitle[lang as "es" | "en"]}
                </p>
              </div>
              <span className="hidden shrink-0 rounded-full bg-brand-soft px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-brand sm:inline-flex">
                {webLabel}
              </span>
            </div>
            <table className="table-clean">
              <thead>
                <tr>
                  <th>{copiesLabel}</th>
                  <th className="!text-right">{storeLabel}</th>
                  <th className="!text-right">{webLabel}</th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.label.es}>
                    <td>
                      <span className="font-medium text-ink">
                        {row.label[lang as "es" | "en"]}
                      </span>
                      {row.hint ? (
                        <span className="block text-[0.7rem] text-muted">
                          {row.hint[lang as "es" | "en"]}
                        </span>
                      ) : null}
                    </td>
                    <td className="text-right tabular-nums text-muted">
                      {formatPrice(row.store, lang)}
                    </td>
                    <td className="text-right font-semibold tabular-nums text-brand">
                      {formatPrice(row.web, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">{note}</p>
    </div>
  );
}
