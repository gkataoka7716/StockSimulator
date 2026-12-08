export type ApiCompany = {
  id: number;
  name: string;
  industry: string;
  subindustry: string;
};

type CompaniesResponse = {
  companies: ApiCompany[];
};

export type GameStarted = {
  game_id: string;
  started_at: string;
  duration_seconds: number;
};

export type StockPricePoint = {
  elapsed_seconds: number;
  price: number;
};

export type MarketEvent = {
  type: "market_event";
  elapsed_seconds: number;
  name: string;
  target_type: "company" | "industry" | "subindustry";
  target: string;
  impact: number;
  duration_seconds: number;
  category: string;
  sentiment: "positive" | "negative";
};

export type GamePriceMessage =
  | {
      type: "history";
      status: "running" | "ended";
      stocks: {
        company_id: number;
        history: StockPricePoint[];
      }[];
    }
  | {
      type: "tick";
      elapsed_seconds: number;
      stocks: {
        company_id: number;
        price: number;
      }[];
    }
  | MarketEvent
  | { type: "ended" };

type RandomCompaniesResponse = {
  companies_id: number[];
};

export type CompanyPerformance = {
  company_id: number;
  performance: number;
  stock_price: number;
};

type CompaniesPerformanceResponse = {
  companies: CompanyPerformance[];
};

type ErrorResponse = {
  detail?: string;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

export async function getCompanies(): Promise<ApiCompany[]> {
  const response = await fetch(`${API_BASE_URL}/api/v0/home/companies/select`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("企業一覧を取得できませんでした。");
  }
  const payload = (await response.json()) as CompaniesResponse;
  return payload.companies;
}

export async function getRandomCompanies(count = 10): Promise<number[]> {
  const response = await fetch(
    `${API_BASE_URL}/api/v0/home/companies/random?count=${count}`,
    { cache: "no-store" },
  );
  if (!response.ok) {
    const payload = (await response.json()) as ErrorResponse;
    throw new Error(payload.detail ?? "ランダム選択に失敗しました。");
  }
  const payload = (await response.json()) as RandomCompaniesResponse;
  return payload.companies_id;
}

export async function saveSelectedCompanies(
  companyIds: number[],
): Promise<GameStarted> {
  const response = await fetch(
    `${API_BASE_URL}/api/v0/confirmation/selected/companies`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(companyIds),
    },
  );
  if (!response.ok) {
    const payload = (await response.json()) as ErrorResponse;
    throw new Error(payload.detail ?? "選択企業を保存できませんでした。");
  }
  return (await response.json()) as GameStarted;
}

export async function endGame(gameId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/v0/games/${gameId}/end`, {
    method: "POST",
  });
  if (!response.ok) {
    const payload = (await response.json()) as ErrorResponse;
    throw new Error(payload.detail ?? "ゲームを終了できませんでした。");
  }
}

export function connectToGame(
  gameId: string,
  onMessage: (message: GamePriceMessage) => void,
  onOpen: () => void,
  onClose: () => void,
  onError: () => void,
): WebSocket {
  const websocketUrl = API_BASE_URL.replace(/^http/, "ws");
  const socket = new WebSocket(`${websocketUrl}/api/v0/games/${gameId}/ws`);
  socket.addEventListener("message", (event: MessageEvent<string>) => {
    onMessage(JSON.parse(event.data) as GamePriceMessage);
  });
  socket.addEventListener("open", onOpen);
  socket.addEventListener("close", onClose);
  socket.addEventListener("error", onError);
  return socket;
}

export async function createCompaniesPerformance(
  companyIds: number[],
): Promise<CompanyPerformance[]> {
  const response = await fetch(
    `${API_BASE_URL}/api/v0/home/companies/performance`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(companyIds),
    },
  );
  if (!response.ok) {
    const payload = (await response.json()) as ErrorResponse;
    throw new Error(payload.detail ?? "業績と株価を作成できませんでした。");
  }
  const payload = (await response.json()) as CompaniesPerformanceResponse;
  return payload.companies;
}
