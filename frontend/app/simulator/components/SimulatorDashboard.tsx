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
  initialNetAssets,
  stocks as stockTemplates,
  type Stock,
} from "./simulatorData";
import {
  connectToGame,
  endGame,
  getCompanies,
  type GamePriceMessage,
  type MarketEvent,
} from "../../hooks/useStockApi";

type SimulatorDashboardProps = {
  companyIds: number[];
  gameId: string;
  startedAtMs: number;
  durationSeconds: number;
};

function updateFromMessage(
  stocks: Stock[],
  message: GamePriceMessage,
): Stock[] {
  if (message.type === "history") {
    return stocks.map((stock) => {
      const companyHistory = message.stocks.find(
        (item) => item.company_id === Number(stock.id),
      )?.history;
      if (!companyHistory || companyHistory.length === 0) {
        return stock;
      }

      const initialPrice = companyHistory[0].price;
      const latestPrice = companyHistory[companyHistory.length - 1].price;
      return {
        ...stock,
        initialPrice,
        price: latestPrice,
        change: ((latestPrice - initialPrice) / initialPrice) * 100,
        chart: companyHistory.map((point) => ({
          elapsedSeconds: point.elapsed_seconds,
          changePercent: ((point.price - initialPrice) / initialPrice) * 100,
        })),
      };
    });
  }

  if (message.type === "tick") {
    const updatedPrices = new Map(
      message.stocks.map((item) => [item.company_id, item.price]),
    );
    return stocks.map((stock) => {
      const price = updatedPrices.get(Number(stock.id));
      if (price === undefined || stock.initialPrice <= 0) {
        return stock;
      }

      const changePercent =
        ((price - stock.initialPrice) / stock.initialPrice) * 100;
      const point = {
        elapsedSeconds: message.elapsed_seconds,
        changePercent,
      };
      const lastPoint = stock.chart[stock.chart.length - 1];
      const chart =
        lastPoint?.elapsedSeconds === message.elapsed_seconds
          ? [...stock.chart.slice(0, -1), point]
          : [...stock.chart, point];
      return {
        ...stock,
        price,
        change: changePercent,
        chart,
      };
    });
  }

  return stocks;
}

export default function SimulatorDashboard({
  companyIds,
  gameId,
  startedAtMs,
  durationSeconds,
}: SimulatorDashboardProps) {
  const [visibleStocks, setVisibleStocks] = useState(initialVisibleStocks);
  const [showIndex, setShowIndex] = useState(true);
  const [selectedStocks, setSelectedStocks] = useState<Stock[]>([]);
  const [companiesError, setCompaniesError] = useState("");
  const [remainingSeconds, setRemainingSeconds] = useState(durationSeconds);
  const [connectionError, setConnectionError] = useState("");
  const [netAssets, setNetAssets] = useState(initialNetAssets);
  const [profitLoss, setProfitLoss] = useState(0);
  const [marketEvents, setMarketEvents] = useState<MarketEvent[]>([]);

  useEffect(() => {
    let cancelled = false;
    let gameEnded = false;
    let reconnectDelay = 1000;
    let reconnectTimer: number | undefined;
    let socket: WebSocket | undefined;

    function connect() {
      if (cancelled || gameEnded) {
        return;
      }
      socket = connectToGame(
        gameId,
        (message) => {
          if (message.type === "ended") {
            gameEnded = true;
            setRemainingSeconds(0);
            socket?.close();
            return;
          }
          if (message.type === "market_event") {
            setMarketEvents((currentEvents) =>
              [message, ...currentEvents].slice(0, 3),
            );
            return;
          }
          setSelectedStocks((currentStocks) => {
            const updatedStocks = updateFromMessage(currentStocks, message);
            const pricedStocks = updatedStocks.filter(
              (stock) => stock.initialPrice > 0,
            );
            if (pricedStocks.length === companyIds.length) {
              const portfolioValue =
                (initialNetAssets / pricedStocks.length) *
                pricedStocks.reduce(
                  (total, stock) => total + stock.price / stock.initialPrice,
                  0,
                );
              setNetAssets(portfolioValue);
              setProfitLoss(portfolioValue - initialNetAssets);
            }
            return updatedStocks;
          });
          if (message.type === "history" && message.status === "ended") {
            gameEnded = true;
            setRemainingSeconds(0);
            socket?.close();
          }
        },
        () => {
          reconnectDelay = 1000;
          setConnectionError("");
        },
        () => {
          if (cancelled || gameEnded) {
            return;
          }
          setConnectionError("株価サーバーに再接続しています。");
          reconnectTimer = window.setTimeout(connect, reconnectDelay);
          reconnectDelay = Math.min(reconnectDelay * 2, 5000);
        },
        () => socket?.close(),
      );
    }

    getCompanies()
      .then((companies) => {
        if (cancelled) {
          return;
        }
        const companiesById = new Map(
          companies.map((company) => [company.id, company]),
        );
        const stocks = companyIds.map((companyId, index) => {
          const company = companiesById.get(companyId);
          const template = stockTemplates[index];
          if (company === undefined || template === undefined) {
            throw new Error("選択した企業情報を読み込めませんでした。");
          }
          return {
            ...template,
            id: String(company.id),
            name: company.name,
            initialPrice: 0,
            price: 0,
            change: 0,
            chart: [],
          };
        });
        setSelectedStocks(stocks);
        connect();
      })
      .catch((error: unknown) =>
        setCompaniesError(
          error instanceof Error
            ? error.message
            : "選択した企業情報を読み込めませんでした。",
        ),
      );

    return () => {
      cancelled = true;
      window.clearTimeout(reconnectTimer);
      socket?.close();
    };
  }, [companyIds, gameId]);

  useEffect(() => {
    const endTime = startedAtMs + durationSeconds * 1000;
    const updateRemainingTime = () => {
      const secondsLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setRemainingSeconds(secondsLeft);
      return secondsLeft;
    };
    if (updateRemainingTime() === 0) {
      return;
    }
    const timer = window.setInterval(() => {
      if (updateRemainingTime() === 0) {
        window.clearInterval(timer);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [durationSeconds, startedAtMs]);

  useEffect(() => {
    if (remainingSeconds !== 0) {
      return;
    }
    endGame(gameId).catch((error: unknown) => {
      setConnectionError(
        error instanceof Error
          ? error.message
          : "ゲームを終了できませんでした。",
      );
    });
  }, [gameId, remainingSeconds]);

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
        {connectionError ? (
          <p className="mb-2 mt-0 text-sm text-[#F5C451]" role="status">
            {connectionError}
          </p>
        ) : null}
        <SummaryCards netAssets={netAssets} profitLoss={profitLoss} />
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
          <MarketNews events={marketEvents} />
        </section>
      </div>
      {remainingSeconds === 0 && (
        <SimulationEndModal netAssets={netAssets} profitLoss={profitLoss} />
      )}
    </main>
  );
}
