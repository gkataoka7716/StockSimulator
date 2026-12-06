import Link from "next/link";
import {
  companies as allCompanies,
  MAX_SELECTION,
} from "../select/components/companyData";
import SelectedCompaniesTable from "./components/SelectedCompaniesTable";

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
  const shuffledCompanyIds =
    mode === "random"
      ? [...allCompanies]
          .sort(() => Math.random() - 0.5)
          .slice(0, MAX_SELECTION)
          .map((company) => company.id)
      : [];
  const companyIds =
    mode === "random"
      ? shuffledCompanyIds
      : companyIdsParam?.split(",").filter(Boolean) ?? [];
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
  const gameQuery = new URLSearchParams({
    mode,
    companies: companyIds.join(","),
  });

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
            <Link
              className={`${focusRingClass} inline-flex min-h-11 min-w-[170px] items-center justify-center rounded-[9px] border border-[#F5C451] bg-[#F5C451] px-[18px] py-3 text-center text-[14px] font-bold text-black no-underline hover:bg-black hover:text-[#F5C451] max-[560px]:w-full`}
              href={`/simulator?${gameQuery.toString()}`}
            >
              ゲーム開始
            </Link>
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