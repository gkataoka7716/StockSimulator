export type ApiCompany = {
  id: number;
  name: string;
  industry: string;
  subindustry: string;
};

type CompaniesResponse = {
  companies: ApiCompany[];
};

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
): Promise<void> {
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
