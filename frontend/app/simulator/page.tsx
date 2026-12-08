import Link from "next/link";
import SimulatorDashboard from "./components/SimulatorDashboard";

type SimulatorPageProps = {
  searchParams: Promise<{ companies?: string | string[] }>;
};

function parseCompanyIds(value?: string | string[]): number[] | null {
  if (typeof value !== "string") {
    return null;
  }

  const companyIds = value.split(",").map(Number);
  if (
    companyIds.length !== 10 ||
    companyIds.some((companyId) => !Number.isInteger(companyId) || companyId <= 0) ||
    new Set(companyIds).size !== 10
  ) {
    return null;
  }

  return companyIds;
}

export default async function SimulatorPage({
  searchParams,
}: SimulatorPageProps) {
  const { companies } = await searchParams;
  const companyIds = parseCompanyIds(companies);

  if (companyIds === null) {
    return (
      <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 bg-black px-6 text-center text-white">
        <h1 className="m-0 text-2xl font-bold">選択企業を確認できません</h1>
        <p className="m-0">
          銘柄選択画面から10社を選び、ゲームを開始してください。
        </p>
        <Link
          className="rounded-lg bg-[#F5C451] px-5 py-3 font-bold text-black"
          href="/select"
        >
          銘柄選択に戻る
        </Link>
      </main>
    );
  }

  return <SimulatorDashboard companyIds={companyIds} />;
}
