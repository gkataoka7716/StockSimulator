export type Stock = {
  id: string;
  name: string;
  price: number;
  change: number;
  color: string;
  chart: number[];
};

export const stocks: Stock[] = [
  {
    id: "future-ai",
    name: "FutureAI Inc.",
    price: 1250,
    change: 2.5,
    color: "#FFFFFF",
    chart: [0, 3.6, 4.6, 5.5, 3.2, 2.5, 4.3, 5.1, 4.0, 5.5, 6.1],
  },
  {
    id: "technova",
    name: "TechNova Corp.",
    price: 980,
    change: 1.2,
    color: "#FFFFFF",
    chart: [0, 3.0, 3.5, 4.7, 3.8, 3.9, 4.1, 5.0, 3.8, 4.8, 3.6],
  },
  {
    id: "global-energy",
    name: "Global Energy",
    price: 720,
    change: -0.6,
    color: "#FFFFFF",
    chart: [0, 2.1, 1.5, 2.3, 3.0, 2.1, 2.4, 3.3, 2.0, 3.2, 3.5],
  },
  {
    id: "next-mobility",
    name: "Next Mobility",
    price: 1120,
    change: 0.8,
    color: "#FFFFFF",
    chart: [0, 1.1, 2.5, 2.0, 1.0, 0.2, 2.2, 3.1, 2.4, 4.4, 3.0],
  },
  {
    id: "food-plus",
    name: "Food Plus",
    price: 840,
    change: 1.9,
    color: "#FFFFFF",
    chart: [0, 1.2, 1.0, 2.1, 2.6, 2.4, 2.9, 4.0, 2.8, 3.2, 3.8],
  },
  {
    id: "health-tech",
    name: "Health Tech",
    price: 940,
    change: 1.1,
    color: "#FFFFFF",
    chart: [0, 0.7, 1.9, 1.4, 2.2, 1.6, 2.6, 3.8, 3.4, 4.2, 4.7],
  },
  {
    id: "eco-power",
    name: "Eco Power",
    price: 770,
    change: -0.7,
    color: "#FFFFFF",
    chart: [0, -3.2, -0.8, 0.5, 1.8, 0.8, 1.2, 2.1, 0.5, 1.8, 2.6],
  },
  {
    id: "star-build",
    name: "Star Build",
    price: 860,
    change: 1.3,
    color: "#FFFFFF",
    chart: [0, 2.1, 1.7, 4.5, 4.8, 2.8, 3.0, 4.2, 2.2, 3.0, 4.1],
  },
  {
    id: "dream-media",
    name: "Dream Media",
    price: 710,
    change: 0.4,
    color: "#FFFFFF",
    chart: [0, 3.1, 2.8, 4.2, 2.8, 3.5, 2.4, 4.5, 3.9, 4.6, 3.3],
  },
  {
    id: "alpha-systems",
    name: "Alpha Systems",
    price: 910,
    change: 1.0,
    color: "#FFFFFF",
    chart: [0, 0.4, 2.2, 2.9, 1.5, 2.2, 3.0, 1.8, 2.9, 3.8, 4.4],
  },
];

export const initialVisibleStocks = [
  "future-ai",
  "technova",
  "global-energy",
  "food-plus",
  "star-build",
  "alpha-systems",
];

export const news = [
  {
    category: "好材料",
    sentiment: "positive",
    headline: "AI関連企業の業績が市場予想を上回る",
  },
  {
    category: "好材料",
    sentiment: "positive",
    headline: "米国の利下げ観測で株式市場に買い",
  },
  {
    category: "懸念材料",
    sentiment: "negative",
    headline: "原材料価格の上昇が企業利益を圧迫",
  },
];

export const indexChart = [0, 1.8, 1.7, 2.8, 2.2, 2.1, 3.6, 3.4, 2.7, 4.2, 5.1];
