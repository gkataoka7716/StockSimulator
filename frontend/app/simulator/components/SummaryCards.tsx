import type { MarketEvent } from "../../hooks/useStockApi";
import MarketNews from "./MarketNews";

type SummaryCardsProps = {
  netAssets: number;
  profitLoss: number;
  marketEvents: MarketEvent[];
};

export default function SummaryCards({
  netAssets,
  profitLoss,
  marketEvents,
}: SummaryCardsProps) {
  const formattedProfitLoss = `${profitLoss > 0 ? "+" : profitLoss < 0 ? "-" : ""}¥${Math.abs(
    Math.round(profitLoss),
  ).toLocaleString("ja-JP")}`;
  const metrics = [
    {
      label: "総資産",
      value: `¥${Math.round(netAssets).toLocaleString("ja-JP")}`,
      icon: "coins",
    },
    {
      label: "損益",
      value: formattedProfitLoss,
      icon: "trend",
    },
  ];

  return (
    <section
      className="grid h-[166px] grid-cols-[minmax(220px,0.6fr)_minmax(0,1.4fr)] gap-[10px] max-[620px]:h-[166px] max-[620px]:grid-cols-[150px_minmax(0,1fr)]"
      aria-label="ゲームの状況"
    >
      <div className="grid h-[166px] grid-rows-2 gap-[10px]">
        {metrics.map((metric) => (
          <article
            className="flex min-h-0 items-center gap-[14px] rounded-[13px] border border-[#F5C451] bg-black px-5 py-[8px] max-[620px]:gap-[8px] max-[620px]:px-3"
            key={metric.label}
          >
            <span
              className="w-[38px] flex-[0_0_38px] text-[#F5C451] max-[620px]:w-[28px] max-[620px]:flex-[0_0_28px]"
              aria-hidden="true"
            >
              {metric.icon === "coins" ? (
                <svg
                  className="block w-full fill-[#F5C451] stroke-[#F5C451] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]"
                  viewBox="0 0 40 40"
                >
                  <ellipse cx="20" cy="8" rx="12" ry="5" />
                  <path d="M8 8v6c0 3 5 5 12 5s12-2 12-5V8M8 16v6c0 3 5 5 12 5s12-2 12-5v-6M8 24v6c0 3 5 5 12 5s12-2 12-5v-6" />
                </svg>
              ) : metric.icon === "trend" ? (
                <svg
                  className="block w-full fill-none stroke-[#F5C451] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]"
                  viewBox="0 0 40 40"
                >
                  <path d="m5 28 10-10 7 6 13-15M27 9h8v8M7 34h27" />
                </svg>
              ) : (
                <svg
                  className="block w-full fill-none stroke-[#F5C451] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]"
                  viewBox="0 0 40 40"
                >
                  <circle cx="20" cy="20" r="15" />
                  <path d="M20 10v11l8 5" />
                </svg>
              )}
            </span>
            <div className="min-w-0">
              <p className="m-0 text-[12px] text-white">{metric.label}</p>
              <p
                className={`mb-0 mt-[2px] overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(15px,1.7vw,21px)] font-[750] tracking-[0.01em] tabular-nums ${metric.value.startsWith("+") ? "text-[#ef4444]" : metric.value.startsWith("-") ? "text-[#3b82f6]" : "text-white"}`}
              >
                {metric.value}
              </p>
            </div>
          </article>
        ))}
      </div>
      <MarketNews events={marketEvents} />
    </section>
  );
}
