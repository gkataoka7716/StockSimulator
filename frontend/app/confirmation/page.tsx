import Link from "next/link";
import { MAX_SELECTION, type Company } from "../select/components/companyData";
import SelectedCompaniesTable from "./components/SelectedCompaniesTable";
import StartGameButton from "./components/StartGameButton";
import {
  createCompaniesPerformance,
  getCompanies,
  getRandomCompanies,
  type CompanyPerformance,
} from "../hooks/useStockApi";

type ConfirmationPageProps = {
  searchParams: Promise<{ mode?: string; companies?: string }>;
};

const focusRingClass =
  "focus-visible:[outline:3px_solid_#F5C451] focus-visible:outline-offset-[3px]";

export default async function ConfirmationPage({
  searchParams,
}: ConfirmationPageProps) {
  const { mode: modeParam, companies: companyIdsParam } = await searchParams;
  const mode = modeParam === "random" ? "random" : "manual";
  let apiError = "";
  let apiCompanies: Awaited<ReturnType<typeof getCompanies>> = [];
  let shuffledCompanyIds: number[] = [];
  let companyPerformanceList: CompanyPerformance[] = [];
  try {
    [apiCompanies, shuffledCompanyIds] = await Promise.all([
      getCompanies(),
      mode === "random"
        ? getRandomCompanies(MAX_SELECTION)
        : Promise.resolve([]),
    ]);
    const companyIds =
      mode === "random"
        ? shuffledCompanyIds
        : (companyIdsParam?.split(",").map(Number).filter(Number.isInteger) ??
          []);
    if (
      companyIds.length === MAX_SELECTION &&
      new Set(companyIds).size === MAX_SELECTION
    ) {
      companyPerformanceList = await createCompaniesPerformance(companyIds);
    }
  } catch (error) {
    apiError =
      error instanceof Error
        ? error.message
        : "企業情報を取得できませんでした。";
  }
  const performanceByCompanyId = new Map(
    companyPerformanceList.map((companyPerformance) => [
      companyPerformance.company_id,
      companyPerformance,
    ]),
  );
  const performanceSymbols: Record<number, string> = {
    1: "↑↑",
    2: "↑",
    3: "→",
    4: "↓",
    5: "↓↓",
  };
  const allCompanies: Company[] = apiCompanies.map((company) => ({
    id: company.id,
    ticker: `SEC-${String(company.id).padStart(3, "0")}`,
    name: company.name,
    industry: company.industry,
    subindustry: company.subindustry,
    price: performanceByCompanyId.get(company.id)?.stock_price ?? 0,
    trend:
      performanceSymbols[
        performanceByCompanyId.get(company.id)?.performance ?? 0
      ] ?? "未生成",
    news:
      performanceByCompanyId.get(company.id) === undefined
        ? "業績・株価未生成"
        : "業績・株価取得済み",
    performance: performanceByCompanyId.get(company.id)?.performance ?? null,
  }));
  const companyIds =
    mode === "random"
      ? shuffledCompanyIds
      : (companyIdsParam?.split(",").map(Number).filter(Number.isInteger) ??
        []);
  const companiesById = new Map(
    allCompanies.map((company) => [company.id, company]),
  );
  const selectedCompanies = companyIds.map((id) => companiesById.get(id));
  const hasValidSelection =
    companyIds.length === MAX_SELECTION &&
    new Set(companyIds).size === MAX_SELECTION &&
    selectedCompanies.every((company) => company !== undefined);
  const companies = hasValidSelection
    ? selectedCompanies.filter((company) => company !== undefined)
    : [];

  return (
    <main className="mx-auto w-[calc(100%-48px)] max-w-[960px] pb-14 pt-[34px] max-[560px]:w-[calc(100%-32px)] max-[560px]:pt-6">
      <Link
        className={`${focusRingClass} mb-[25px] inline-block text-[13px] text-white no-underline hover:text-[#F5C451]`}
        href={mode === "random" ? "/home" : "/select"}
      >
        ← {mode === "random" ? "ホームに戻る" : "銘柄選択に戻る"}
      </Link>

      <header className="mb-6">
        <p className="mb-[7px] mt-0 text-[11px] font-bold tracking-[0.13em] text-[#F5C451]">
          S&amp;P 10 CHALLENGE
        </p>
        <h1 className="m-0 text-[clamp(28px,4vw,38px)] tracking-[-0.04em]">
          選択内容の確認
        </h1>
        <p className="mb-0 mt-[9px] text-[14px] text-white">
          ゲームで使用する企業を確認してください。
        </p>
      </header>

      {apiError ? (
        <p
          className="mb-5 rounded-[12px] border border-[#F5C451] px-4 py-3 text-[13px] text-[#F5C451]"
          role="alert"
        >
          {apiError}
        </p>
      ) : null}

      {hasValidSelection ? (
        <>
          <section className="overflow-hidden rounded-[14px] border border-[#F5C451] bg-black">
            <div className="flex items-center justify-between border-b border-[#F5C451] px-5 py-4">
              <h2 className="m-0 text-[16px]">選択した企業</h2>
              <span className="rounded-full border border-[#F5C451] bg-[#F5C451] px-3 py-[6px] text-[12px] font-bold text-black">
                {companies.length} 社
              </span>
            </div>
            <SelectedCompaniesTable companies={companies} />
          </section>

          <footer className="mt-6 flex items-center justify-between gap-4 rounded-[14px] border border-[#F5C451] bg-black px-[18px] py-4 max-[560px]:items-stretch max-[560px]:flex-col">
            <p className="m-0 text-[13px] text-white">
              選択した10社でゲームを開始します。
            </p>
            <StartGameButton companyIds={companyIds} />
          </footer>
        </>
      ) : (
        <section
          className="rounded-[14px] border border-[#F5C451] bg-black px-5 py-10 text-center"
          role="alert"
        >
          <p className="m-0 text-[14px] text-white">
            選択内容を確認できませんでした。銘柄選択画面から10社選び直してください。
          </p>
          <Link
            className={`${focusRingClass} mt-5 inline-block rounded-[9px] border border-[#F5C451] bg-[#F5C451] px-5 py-3 text-[14px] font-bold text-black no-underline hover:bg-black hover:text-[#F5C451]`}
            href="/select"
          >
            銘柄を選び直す
          </Link>
        </section>
      )}
    </main>
  );
}
