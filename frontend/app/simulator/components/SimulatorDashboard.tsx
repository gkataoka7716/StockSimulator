"use client";

import { useState } from "react";
import DashboardHeader from "./DashboardHeader";
import HoldingsPanel from "./HoldingsPanel";
import MarketNews from "./MarketNews";
import PerformanceChart from "./PerformanceChart";
import SimulatorDashboardStyles from "./SimulatorDashboard.module.css";
import StockSelector from "./StockSelector";
import SummaryCards from "./SummaryCards";
import { initialVisibleStocks } from "./simulatorData";

export default function SimulatorDashboard() {
  const [visibleStocks, setVisibleStocks] = useState(initialVisibleStocks);
  const [showIndex, setShowIndex] = useState(true);

  return (
    <main className={SimulatorDashboardStyles.dashboard}>
      <div className={SimulatorDashboardStyles.backdrop} aria-hidden="true" />
      <div className={SimulatorDashboardStyles.content}>
        <DashboardHeader />
        <SummaryCards />
        <section className={SimulatorDashboardStyles.chartLayout} aria-label="株価チャート">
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
        <section className={SimulatorDashboardStyles.bottomLayout} aria-label="保有銘柄と市場情報">
          <HoldingsPanel />
          <MarketNews />
          <div className={SimulatorDashboardStyles.continueCard}>
            <span className={SimulatorDashboardStyles.playIcon} aria-hidden="true" />
            <span>ゲームを続ける</span>
          </div>
        </section>
      </div>
    </main>
  );
}
