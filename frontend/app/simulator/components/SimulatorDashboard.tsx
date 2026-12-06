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
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_72%_5%,rgb(0_111_255_/_24%),transparent_33%),radial-gradient(ellipse_at_83%_83%,rgb(0_81_208_/_22%),transparent_30%),#020d20] px-[18px] pb-[34px] pt-[14px] text-[#e8f2ff] max-[640px]:px-3 max-[640px]:pb-6 max-[640px]:pt-3">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(38_122_217_/_8%)_1px,transparent_1px),linear-gradient(90deg,rgb(38_122_217_/_8%)_1px,transparent_1px)] opacity-50 [background-size:46px_46px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />
      <div className="relative z-[1] mx-auto w-full max-w-[1480px]">
        <DashboardHeader />
        <SummaryCards />
        <section className="mt-[10px] grid grid-cols-[minmax(205px,0.72fr)_minmax(0,3.28fr)] gap-[10px] max-[640px]:grid-cols-[minmax(0,1fr)]" aria-label="株価チャート">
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
        <section className="mt-[10px] grid grid-cols-[minmax(0,1.7fr)_minmax(270px,1.05fr)_minmax(180px,0.62fr)] items-stretch gap-[10px] max-[900px]:grid-cols-[minmax(0,1.3fr)_minmax(260px,1fr)] max-[640px]:grid-cols-[minmax(0,1fr)]" aria-label="保有銘柄と市場情報">
          <HoldingsPanel />
          <MarketNews />
          <div className="flex min-h-[150px] items-center justify-center gap-3 rounded-[17px] border border-[#08a9ff] bg-[linear-gradient(135deg,#068bff,#064ac5)] text-[18px] font-extrabold text-white shadow-[0_0_24px_rgb(0_144_255_/_28%),inset_0_1px_rgb(255_255_255_/_25%)] [text-shadow:0_1px_5px_rgb(0_0_0_/_25%)] max-[900px]:col-span-full max-[900px]:min-h-[70px] max-[640px]:col-auto">
            <span className="h-0 w-0 border-b-[12px] border-l-[19px] border-t-[12px] border-b-transparent border-l-white border-t-transparent drop-shadow-[0_1px_2px_rgb(0_0_0_/_25%)]" aria-hidden="true" />
            <span>ゲームを続ける</span>
          </div>
        </section>
      </div>
    </main>
  );
}
