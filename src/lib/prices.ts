export type Bilingual = { es: string; en: string };

export type PrintPriceRow = {
  label: Bilingual;
  store: number;
  web: number;
  hint?: Bilingual;
};

export type PrintPriceTable = {
  id: "bwA4" | "colorA4" | "bwA3" | "colorA3";
  title: Bilingual;
  subtitle: Bilingual;
  rows: PrintPriceRow[];
};

export const printPrices: PrintPriceTable[] = [
  {
    id: "bwA4",
    title: { es: "Blanco y negro · A4", en: "Black & white · A4" },
    subtitle: { es: "El precio más ajustado para apuntes y documentos.", en: "The best price for notes and documents." },
    rows: [
      { label: { es: "1 – 10 copias", en: "1 – 10 copies" }, store: 0.1, web: 0.035 },
      { label: { es: "11 – 100 copias", en: "11 – 100 copies" }, store: 0.05, web: 0.035 },
      { label: { es: "101 copias o más", en: "101 copies or more" }, store: 0.04, web: 0.035 },
      { label: { es: "DNI", en: "ID card" }, store: 0.15, web: 0.035 },
      {
        label: { es: "A mano o de libro", en: "Handwritten or book" },
        store: 0.1,
        web: 0.035,
        hint: { es: "Servicio 24 h: 0,09 €", en: "24 h service: €0.09" },
      },
    ],
  },
  {
    id: "colorA4",
    title: { es: "Color · A4", en: "Colour · A4" },
    subtitle: { es: "Ideal para trabajos, presentaciones y material de clase.", en: "Ideal for projects, presentations and class material." },
    rows: [
      { label: { es: "1 – 10 copias", en: "1 – 10 copies" }, store: 0.4, web: 0.2 },
      { label: { es: "11 – 100 copias", en: "11 – 100 copies" }, store: 0.35, web: 0.2 },
      { label: { es: "101 copias o más", en: "101 copies or more" }, store: 0.25, web: 0.2 },
      { label: { es: "Multicopia", en: "Multi-copy" }, store: 0.95, web: 0.2 },
      { label: { es: "DNI", en: "ID card" }, store: 0.75, web: 0.2 },
    ],
  },
  {
    id: "bwA3",
    title: { es: "Blanco y negro · A3", en: "Black & white · A3" },
    subtitle: { es: "Planos, láminas y documentos de gran formato.", en: "Plans, sheets and large-format documents." },
    rows: [
      { label: { es: "1 – 10 copias", en: "1 – 10 copies" }, store: 0.15, web: 0.07 },
      { label: { es: "11 – 100 copias", en: "11 – 100 copies" }, store: 0.12, web: 0.07 },
    ],
  },
  {
    id: "colorA3",
    title: { es: "Color · A3", en: "Colour · A3" },
    subtitle: { es: "Pósteres, planos y presentaciones a color.", en: "Posters, plans and colour presentations." },
    rows: [
      { label: { es: "1 – 10 copias", en: "1 – 10 copies" }, store: 0.6, web: 0.35 },
      { label: { es: "11 – 100 copias", en: "11 – 100 copies" }, store: 0.5, web: 0.35 },
      { label: { es: "101 copias o más", en: "101 copies or more" }, store: 0.4, web: 0.35 },
    ],
  },
];

export type BindingPriceRow = {
  coils: number;
  sheets: number;
  sameDay: number;
  nextDay: number;
};

export const spiralPrices: BindingPriceRow[] = [
  { coils: 6, sheets: 30, sameDay: 3.0, nextDay: 1.5 },
  { coils: 8, sheets: 40, sameDay: 3.25, nextDay: 1.75 },
  { coils: 10, sheets: 60, sameDay: 3.45, nextDay: 1.95 },
  { coils: 12, sheets: 90, sameDay: 3.7, nextDay: 2.2 },
  { coils: 14, sheets: 120, sameDay: 3.9, nextDay: 2.4 },
  { coils: 16, sheets: 140, sameDay: 4.1, nextDay: 2.6 },
  { coils: 18, sheets: 160, sameDay: 4.45, nextDay: 2.95 },
  { coils: 20, sheets: 175, sameDay: 4.65, nextDay: 3.15 },
  { coils: 22, sheets: 190, sameDay: 4.85, nextDay: 3.35 },
  { coils: 24, sheets: 210, sameDay: 5.25, nextDay: 3.75 },
  { coils: 26, sheets: 220, sameDay: 5.55, nextDay: 4.05 },
  { coils: 28, sheets: 240, sameDay: 5.9, nextDay: 4.4 },
  { coils: 30, sheets: 260, sameDay: 6.2, nextDay: 4.7 },
  { coils: 32, sheets: 280, sameDay: 6.55, nextDay: 5.05 },
  { coils: 34, sheets: 300, sameDay: 6.9, nextDay: 5.4 },
  { coils: 36, sheets: 320, sameDay: 7.25, nextDay: 5.75 },
  { coils: 38, sheets: 340, sameDay: 7.6, nextDay: 6.1 },
  { coils: 40, sheets: 360, sameDay: 7.95, nextDay: 6.45 },
  { coils: 42, sheets: 380, sameDay: 8.3, nextDay: 6.8 },
  { coils: 44, sheets: 400, sameDay: 8.7, nextDay: 7.2 },
  { coils: 46, sheets: 420, sameDay: 9.1, nextDay: 7.6 },
  { coils: 48, sheets: 435, sameDay: 9.5, nextDay: 8.0 },
  { coils: 50, sheets: 450, sameDay: 9.9, nextDay: 8.4 },
];

export type ThermalPriceRow = {
  count: number;
  sheets: number;
  sameDay: number;
  nextDay: number;
};

export const thermalPrices: ThermalPriceRow[] = [
  { count: 2, sheets: 20, sameDay: 2.6, nextDay: 2.4 },
  { count: 4, sheets: 40, sameDay: 2.9, nextDay: 2.7 },
  { count: 6, sheets: 60, sameDay: 3.1, nextDay: 2.9 },
  { count: 8, sheets: 80, sameDay: 3.4, nextDay: 3.2 },
  { count: 10, sheets: 100, sameDay: 3.5, nextDay: 3.3 },
  { count: 12, sheets: 120, sameDay: 3.7, nextDay: 3.5 },
  { count: 15, sheets: 150, sameDay: 4.4, nextDay: 4.2 },
];

export const extras = {
  laminate: [
    { label: { es: "DNI", en: "ID card" }, price: 1.0 },
    { label: { es: "A4", en: "A4" }, price: 1.5 },
    { label: { es: "A3", en: "A3" }, price: 2.5 },
  ],
  scan: [
    { label: { es: "Blanco y negro", en: "Black & white" }, price: 0.1 },
    { label: { es: "Color", en: "Colour" }, price: 0.3 },
  ],
  cut: [{ label: { es: "Corte", en: "Cut" }, price: 0.1 }],
};

export type PrintMode = "store" | "web";
export type PrintColor = "bw" | "color";
export type PrintSize = "a4" | "a3";

export function getUnitPrice(color: PrintColor, size: PrintSize, quantity: number, mode: PrintMode) {
  const tableId = `${color}${size === "a4" ? "A4" : "A3"}` as PrintPriceTable["id"];
  const table = printPrices.find((t) => t.id === tableId);
  if (!table) return 0;

  if (mode === "web") return table.rows[0].web;

  const first = table.rows[0];
  const second = table.rows[1];
  const third = table.rows[2];

  if (quantity <= 10) return first.store;
  if (quantity <= 100) return second.store;
  return third.store;
}
