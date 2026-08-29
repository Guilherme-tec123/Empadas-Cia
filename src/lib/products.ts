export type Category = "kits" | "bolos" | "salgados" | "doces";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  priceLabel: string;
  category: Category;
  image: string;
};

export const categories: { id: Category | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "kits", label: "Kits" },
  { id: "bolos", label: "Bolos" },
  { id: "salgados", label: "Salgados" },
  { id: "doces", label: "Doces" },
];

export const products: Product[] = [
  {
    id: "kit-festa",
    name: "Kit Festa",
    description: "Bolo + brigadeiro/beijinho",
    price: 19,
    priceLabel: "R$ 19,00",
    category: "kits",
    image: "/festa.jpeg"
  },
  {
    id: "kit-empada",
    name: "Kit Empada",
    description: "Escolha seu sabor de empada e leve um refrigerante.",
    price: 25,
    priceLabel: "R$ 25,00",
    category: "kits",
    image:"/kit1.jpeg",
  },
  {
    id: "kit-empada-doce-torta",
    name: "Kit Empada doce + torta",
    description: "Empada doce com uma torta deliciosa, além do refrigerante.",
    price: 25,
    priceLabel: "R$ 25,00",
    category: "kits",
    image: "/kit3.jpeg",
  },
  {
    id: "bolos",
    name: "Bolos",
    description: "Muitas variedades de bolos. (Consultar sabores)",
    price: 85,
    priceLabel: "R$ 85,00 / kg",
    category: "bolos",
    image: "/bolo_pot1.jpeg",
  },
  {
    id: "empada-marmita",
    name: "Empada na Marmita",
    description: "Muitas variedades de empadas.",
    price: 17,
    priceLabel: "R$ 17,00 / un.",
    category: "salgados",
    image:"/empada.jpeg",
  },
  {
    id: "mix-salgadinhos",
    name: "Mix de Salgadinhos",
    description: "12 mini salgados.",
    price: 15,
    priceLabel: "R$ 15,00",
    category: "salgados",
    image:"/misto.jpeg",
  },
  {
    id: "coxinha",
    name: "Coxinha",
    description: "25 coxinhas de tamanho médio.",
    price: 45,
    priceLabel: "R$ 45,00",
    category: "salgados",
    image:"/cox.jpeg",
  },
  {
    id: "torta-marmita",
    name: "Tortas na Marmita",
    description: "Variedades de sabores.",
    price: 17,
    priceLabel: "R$ 17,00",
    category: "salgados",
    image:"/torta.jpeg",
  },
  {
    id: "doces-cento",
    name: "Doces",
    description: "Brigadeiros e beijinhos — o cento.",
    price: 85,
    priceLabel: "R$ 85,00 o cento",
    category: "doces",
    image: "/bbc.jpeg",
  },
  {
    id: "doces-festa",
    name: "Doces de Festa",
    description: "Mix de 4 doces de festa.",
    price: 10,
    priceLabel: "R$ 10,00",
    category: "doces",
    image:"/doce-festa.jpeg"
  },
];

export const WHATSAPP_NUMBER = "5511970837749";

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
