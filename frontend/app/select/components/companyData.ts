export type Company = {
  id: number;
  ticker: string;
  name: string;
  price: number;
  industry: string;
  subindustry: string;
  trend: string;
  news: string;
  performance: number | null;
};

export const MAX_SELECTION = 10;
