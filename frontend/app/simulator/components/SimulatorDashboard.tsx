"use client";

import { useState } from "react";
import DashboardHeader from "./DashboardHeader";
import HoldingsPanel from "./HoldingsPanel";
import MarketNews from "./MarketNews";
import PerformanceChart from "./PerformanceChart";
import StockSelector from "./StockSelector";
import SummaryCards from "./SummaryCards";
import { initialVisibleStocks } from "./simulatorData";

export default function SimulatorDashboard() {
  const [visibleStocks, setVisibleStocks] = useState(initialVisibleStocks);
  const [showIndex, setShowIndex] = useState(true);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-[18px] pb-[34px] pt-[14px] text-white max-[640px]:px-3 max-[640px]:pb-6 max-[640px]:pt-3">
      <div className="relative z-[1] mx-auto w-full max-w-[1480px]">
        <DashboardHeader />
        <SummaryCards />
        <section
          className="mt-[10px] grid grid-cols-[minmax(205px,0.72fr)_minmax(0,3.28fr)] gap-[10px] max-[640px]:grid-cols-[minmax(0,1fr)]"
          aria-label="株価チャート"
        >
          <StockSelector
            visibleStocks={visibleStocks}
            onVisibleStocksChange={setVisibleStocks}
          />
          <PerformanceChart
            visibleStocks={visibleStocks}
            showIndex={showIndex}
            onShowIndexChange={setShowIndex}
          />
        </section>
        <section
          className="mt-[10px] grid grid-cols-[minmax(0,1.7fr)_minmax(270px,1.05fr)_minmax(180px,0.62fr)] items-stretch gap-[10px] max-[900px]:grid-cols-[minmax(0,1.3fr)_minmax(260px,1fr)] max-[640px]:grid-cols-[minmax(0,1fr)]"
          aria-label="保有銘柄と市場情報"
        >
          <HoldingsPanel />
          <MarketNews />
        </section>
      </div>
    </main>
  );
}
