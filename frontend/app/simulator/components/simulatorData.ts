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

export const STOCK_COLORS = [
  "#FFFFFF",
  "#60A5FA",
  "#F87171",
  "#34D399",
  "#FBBF24",
  "#A78BFA",
  "#22D3EE",
  "#FB923C",
  "#F472B6",
  "#A3E635",
];

export const initialVisibleStocks: string[] = [];

export const initialNetAssets = 1_000_000;
