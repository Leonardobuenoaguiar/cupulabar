/**
 * ============================================================
 * CARDÁPIO DIGITAL: CÚPULA BAR
 * Para atualizar preços ou produtos, edite apenas este arquivo.
 * `price`: preço único (somente o número, como string).
 * `dual`: dois preços: use junto de `dualLabel` na categoria
 *         (ex.: 500ml/700ml ou Bally/Red Bull).
 * Preço com duas opções avulsas: use "22 / 30".
 * ============================================================
 */

interface MenuItem {
  name: string;
  price: string;
  note?: string;
}

interface DualPriceItem {
  name: string;
  dual: [string, string];
}

export type MenuCategory = {
  id: string;
  label: string;
} & (
  | { dualLabel?: never; items: MenuItem[] }
  | { dualLabel: [string, string]; items: DualPriceItem[] }
);

export const MENU: MenuCategory[] = [
  {
    id: "cervejas",
    label: "Cervejas",
    items: [
      { name: "Cerveja promocional", price: "12" },
      { name: "Heineken / Corona", price: "15" },
      { name: "Litro", price: "23" },
      { name: "Balde promocional", price: "60" },
      { name: "Balde Heineken / Corona", price: "70" },
    ],
  },
  {
    id: "copao",
    label: "Copão",
    dualLabel: ["500 ml", "700 ml"],
    items: [
      { name: "Absolut", dual: ["25", "35"] },
      { name: "Red Label", dual: ["25", "35"] },
      { name: "Beefeater", dual: ["25", "35"] },
      { name: "Tanqueray", dual: ["25", "35"] },
      { name: "Jack", dual: ["28", "38"] },
      { name: "Black Label", dual: ["30", "40"] },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      { name: "Gin tônica", price: "28" },
      { name: "Jagerbomb", price: "30" },
      { name: "Jagercoke", price: "30" },
      { name: "Jack coke", price: "30" },
      { name: "Jager tropical", price: "32" },
      { name: "Piñacolada", price: "32" },
      { name: "Lagoa azul", price: "32" },
      { name: "Mojito", price: "32" },
      { name: "Sexy on the beach", price: "32" },
      { name: "Aperol spritz", price: "32" },
      { name: "Jack lemonade", price: "34" },
      { name: "Jack tropical", price: "34" },
      { name: "Black Cúpula", price: "35", note: "autoral da casa" },
      { name: "Cúpula Pink", price: "35", note: "autoral da casa" },
    ],
  },
  {
    id: "caipirinhas",
    label: "Caipirinhas",
    items: [
      { name: "Limão", price: "22 / 30" },
      { name: "Demais sabores", price: "25 / 33" },
    ],
  },
  {
    id: "doses",
    label: "Doses",
    items: [
      { name: "Dom Luiz", price: "20" },
      { name: "Licor 43", price: "25" },
    ],
  },
  {
    id: "vinhos",
    label: "Vinhos",
    items: [
      { name: "Tinto suave", price: "99" },
      { name: "Tinto seco", price: "129" },
      { name: "Branco", price: "129" },
      { name: "Rosé", price: "129" },
    ],
  },
  {
    id: "combos",
    label: "Combos",
    dualLabel: ["Bally", "Red Bull"],
    items: [
      { name: "Orloff", dual: ["180", "220"] },
      { name: "Absolut", dual: ["250", "300"] },
      { name: "Red Label", dual: ["250", "300"] },
      { name: "Tanqueray", dual: ["300", "350"] },
      { name: "Beefeater", dual: ["300", "350"] },
      { name: "Jack Daniels Nº 7", dual: ["350", "400"] },
      { name: "Jack Daniels Sabores", dual: ["370", "420"] },
      { name: "Black Label", dual: ["400", "450"] },
      { name: "Buchanan's", dual: ["420", "470"] },
      { name: "Gold Label", dual: ["420", "600"] },
    ],
  },
  {
    id: "nao-alcoolicos",
    label: "Não alcoólicos",
    items: [
      { name: "Água", price: "6" },
      { name: "Refrigerantes", price: "7" },
      { name: "Red Bull", price: "16" },
      { name: "Bally 2L", price: "40" },
    ],
  },
  {
    id: "narguile",
    label: "Narguilé",
    items: [
      { name: "Sessão de narguilé", price: "60" },
      { name: "Narguilé Full Night", price: "150" },
    ],
  },
  {
    id: "gastronomia",
    label: "Gastronomia",
    items: [{ name: "Pizza na tábua", price: "25", note: "cozinha by GTK Street Food" }],
  },
];

/** formata "28" -> "R$ 28" e "22 / 30" -> "R$ 22 / R$ 30" */
export function formatPrice(value: string): string {
  return value
    .split("/")
    .map((part) => `R$ ${part.trim()}`)
    .join(" / ");
}
