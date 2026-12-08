"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardHeader from "./DashboardHeader";
import HoldingsPanel from "./HoldingsPanel";
import MarketNews from "./MarketNews";
import PerformanceChart from "./PerformanceChart";
import StockSelector from "./StockSelector";
import SummaryCards from "./SummaryCards";
import SimulationEndModal from "./SimulationEndModal";
import {
  initialVisibleStocks,
  portfolioSummary,
  stocks as stockTemplates,
  type Stock,
} from "./simulatorData";
import {
  createCompaniesPerformance,
  getCompanies,
} from "../../hooks/useStockApi";

const simulationDurationSeconds = 10 * 60;

type SimulatorDashboardProps = {
  companyIds: number[];
};

export default function SimulatorDashboard({
  companyIds,
}: SimulatorDashboardProps) {
  const [visibleStocks, setVisibleStocks] = useState(initialVisibleStocks);
  const [showIndex, setShowIndex] = useState(true);
  const [selectedStocks, setSelectedStocks] = useState<Stock[]>([]);
  const [companiesError, setCompaniesError] = useState("");
  const [remainingSeconds, setRemainingSeconds] = useState(
    simulationDurationSeconds,
  );

  useEffect(() => {
    Promise.all([
      getCompanies(),
      createCompaniesPerformance(companyIds),
    ])
      .then(([companies, performanceList]) => {
        const companiesById = new Map(
          companies.map((company) => [company.id, company]),
        );
        const performanceById = new Map(
          performanceList.map((performance) => [
            performance.company_id,
            performance,
          ]),
        );
        const stocks = companyIds.map((companyId, index) => {
          const company = companiesById.get(companyId);
          const performance = performanceById.get(companyId);
          const template = stockTemplates[index];

          if (
            company === undefined ||
            performance === undefined ||
            template === undefined
          ) {
            throw new Error("選択した企業情報を読み込めませんでした。");
          }

          return {
            ...template,
            id: String(company.id),
            name: company.name,
            price: performance.stock_price,
            change: 0,
          };
        });

        setSelectedStocks(stocks);
      })
      .catch((error: unknown) =>
        setCompaniesError(
          error instanceof Error
            ? error.message
            : "選択した企業情報を読み込めませんでした。",
        ),
      );
  }, [companyIds]);

  useEffect(() => {
    const endTime = Date.now() + simulationDurationSeconds * 1000;
    const timer = window.setInterval(() => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000),
      );
      setRemainingSeconds(secondsLeft);

      if (secondsLeft === 0) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (companiesError) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-6 text-center text-white">
        <p className="m-0 text-[#F5C451]" role="alert">
          {companiesError}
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

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-[18px] pb-[34px] pt-[14px] text-white max-[640px]:px-3 max-[640px]:pb-6 max-[640px]:pt-3">
      <div className="relative z-[1] mx-auto w-full max-w-[1480px]">
        <DashboardHeader remainingSeconds={remainingSeconds} />
        <SummaryCards />
        <section
          className="mt-[10px] grid grid-cols-[minmax(205px,0.72fr)_minmax(0,3.28fr)] gap-[10px] max-[640px]:grid-cols-[minmax(0,1fr)]"
          aria-label="株価チャート"
        >
          <StockSelector
            stocks={selectedStocks}
            visibleStocks={visibleStocks}
            onVisibleStocksChange={setVisibleStocks}
          />
          <PerformanceChart
            stocks={selectedStocks}
            visibleStocks={visibleStocks}
            showIndex={showIndex}
            onShowIndexChange={setShowIndex}
          />
        </section>
        <section
          className="mt-[10px] grid grid-cols-[minmax(0,1.7fr)_minmax(270px,1.05fr)_minmax(180px,0.62fr)] items-stretch gap-[10px] max-[900px]:grid-cols-[minmax(0,1.3fr)_minmax(260px,1fr)] max-[640px]:grid-cols-[minmax(0,1fr)]"
          aria-label="保有銘柄と市場情報"
        >
          <HoldingsPanel stocks={selectedStocks} />
          <MarketNews />
        </section>
      </div>
      {remainingSeconds === 0 && (
        <SimulationEndModal
          netAssets={portfolioSummary.netAssets}
          profitLoss={portfolioSummary.profitLoss}
        />
      )}
    </main>
  );
}
