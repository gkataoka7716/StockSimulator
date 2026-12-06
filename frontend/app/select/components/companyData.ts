export type Company = {
  id: string;
  ticker: string;
  name: string;
  price: number;
  industry: string;
  trend: string;
  news: string;
};

export const industries = ["テクノロジー", "金融", "ヘルスケア", "消費財", "エネルギー"];

const trends = ["成長中", "安定", "成長中", "安定", "下降傾向"];
const headlines = [
  "新サービスを発表",
  "四半期業績が市場予想を上回る",
  "新たな事業提携を締結",
  "海外市場への進出を発表",
  "研究開発への投資を拡大",
];

export const companies: Company[] = Array.from({ length: 100 }, (_, index) => {
  const number = index + 1;
  const group = Math.floor(index / 20);

  return {
    id: `company-${number}`,
    ticker: `COMPANY ${String(number).padStart(3, "0")}`,
    name: `企業${number}`,
    price: 1125 + index * 125,
    industry: industries[group],
    trend: trends[index % trends.length],
    news: headlines[index % headlines.length],
  };
});

export const MAX_SELECTION = 10;
