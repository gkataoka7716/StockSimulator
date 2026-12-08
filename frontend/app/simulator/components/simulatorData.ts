export type Stock = {
  id: string;
  name: string;
  initialPrice: number;
  price: number;
  change: number;
  color: string;
  chart: StockPoint[];
};

export type StockPoint = {
  elapsedSeconds: number;
  changePercent: number;
};

export const stocks: Stock[] = [
  {
    id: "future-ai",
    name: "FutureAI Inc.",
    initialPrice: 0,
    price: 1250,
    change: 2.5,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "technova",
    name: "TechNova Corp.",
    initialPrice: 0,
    price: 980,
    change: 1.2,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "global-energy",
    name: "Global Energy",
    initialPrice: 0,
    price: 720,
    change: -0.6,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "next-mobility",
    name: "Next Mobility",
    initialPrice: 0,
    price: 1120,
    change: 0.8,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "food-plus",
    name: "Food Plus",
    initialPrice: 0,
    price: 840,
    change: 1.9,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "health-tech",
    name: "Health Tech",
    initialPrice: 0,
    price: 940,
    change: 1.1,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "eco-power",
    name: "Eco Power",
    initialPrice: 0,
    price: 770,
    change: -0.7,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "star-build",
    name: "Star Build",
    initialPrice: 0,
    price: 860,
    change: 1.3,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "dream-media",
    name: "Dream Media",
    initialPrice: 0,
    price: 710,
    change: 0.4,
    color: "#FFFFFF",
    chart: [],
  },
  {
    id: "alpha-systems",
    name: "Alpha Systems",
    initialPrice: 0,
    price: 910,
    change: 1.0,
    color: "#FFFFFF",
    chart: [],
  },
];

export const initialVisibleStocks: string[] = [];

export const initialNetAssets = 1_000_000;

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
