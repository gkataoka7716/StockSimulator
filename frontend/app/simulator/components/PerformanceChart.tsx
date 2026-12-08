import { indexChart, type Stock } from "./simulatorData";

type PerformanceChartProps = {
  stocks: Stock[];
  visibleStocks: string[];
  showIndex: boolean;
  onShowIndexChange: (visible: boolean) => void;
};

const times = Array.from({ length: 11 }, (_, index) => `${index}:00`);
const yTicks = [8, 6, 4, 2, 0, -2, -4];
const xAt = (index: number) => 50 + index * 75;
const yAt = (value: number) => 300 - ((value + 4) / 12) * 280;
const toPoints = (values: number[]) =>
  values.map((value, index) => `${xAt(index)},${yAt(value)}`).join(" ");

function ChartGrid() {
  return (
    <>
      {yTicks.map((tick) => (
        <g key={tick}>
          <line
            x1="50"
            x2="800"
            y1={yAt(tick)}
            y2={yAt(tick)}
            className="stroke-white [stroke-width:1]"
          />
          <text
            x="5"
            y={yAt(tick) + 4}
            className="fill-white [font-family:Arial,sans-serif] [font-size:13px]"
          >
            {tick > 0 ? "+" : ""}
            {tick}%
          </text>
        </g>
      ))}
      {times.map((time, index) => (
        <g key={time}>
          <line
            x1={xAt(index)}
            x2={xAt(index)}
            y1="20"
            y2="300"
            className="stroke-white [stroke-width:1]"
          />
          <text
            x={xAt(index)}
            y="324"
            textAnchor="middle"
            className="fill-white [font-family:Arial,sans-serif] [font-size:13px]"
          >
            {time}
          </text>
        </g>
      ))}
    </>
  );
}

function ChartArea() {
  return (
    <>
      {times.slice(1).map((time, index) => (
        <rect
          key={`bar-${time}`}
          x={xAt(index + 1) - 13}
          y={yAt(indexChart[index + 1])}
          width="26"
          height={300 - yAt(indexChart[index + 1])}
          fill="url(#chartArea)"
        />
      ))}
    </>
  );
}

function StockSeries({
  stocks,
  visibleStocks,
}: Pick<PerformanceChartProps, "stocks" | "visibleStocks">) {
  const visibleSeries = stocks.filter((stock) =>
    visibleStocks.includes(stock.id),
  );

  return (
    <>
      {visibleSeries.map((stock) => (
        <polyline
          key={stock.id}
          points={toPoints(stock.chart)}
          fill="none"
          stroke={stock.color}
          strokeWidth="1.8"
          strokeOpacity=".56"
        />
      ))}
    </>
  );
}

function IndexSeries() {
  return (
    <>
      <polyline
        points={toPoints(indexChart)}
        fill="none"
        stroke="#F5C451"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {indexChart.map((value, index) => (
        <circle
          key={index}
          cx={xAt(index)}
          cy={yAt(value)}
          r="5"
          fill="#F5C451"
          stroke="black"
          strokeWidth="2"
        />
      ))}
      <rect
        x={xAt(10) - 31}
        y={yAt(indexChart[10]) - 42}
        width="62"
        height="26"
        rx="10"
        fill="#F5C451"
      />
      <text
        x={xAt(10)}
        y={yAt(indexChart[10]) - 24}
        textAnchor="middle"
        className="fill-black text-[14px] font-extrabold"
      >
        +5.1%
      </text>
    </>
  );
}

export default function PerformanceChart({
  stocks,
  visibleStocks,
  showIndex,
  onShowIndexChange,
}: PerformanceChartProps) {
  return (
    <section className="min-w-0 overflow-hidden rounded-[14px] border border-[#F5C451] bg-black px-[14px] pb-2 pt-3 max-[640px]:px-[9px] max-[640px]:pb-[7px] max-[640px]:pt-[11px]">
      <div className="flex min-h-[31px] items-center justify-between gap-[14px] max-[900px]:items-start max-[900px]:flex-col max-[900px]:gap-2">
        <h2 className="m-0 whitespace-nowrap text-[15px] max-[640px]:text-[13px]">
          <span
            className="mr-[7px] align-[-2px] text-2xl text-[#F5C451]"
            aria-hidden="true"
          >
            ⌁
          </span>{" "}
          S&amp;P 10 INDEX / 個別株価チャート
        </h2>
        <div className="flex items-center gap-[14px] whitespace-nowrap text-[11px] text-white max-[640px]:flex-wrap max-[640px]:gap-[10px] max-[640px]:text-[10px]">
          <label className="flex cursor-pointer items-center gap-[6px]">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={showIndex}
              onChange={(event) => onShowIndexChange(event.target.checked)}
            />
            <span className="relative w-5 border-t-[3px] border-[#F5C451] after:absolute after:-top-[5px] after:left-[7px] after:h-[7px] after:w-[7px] after:rounded-full after:bg-[#F5C451] after:content-[''] peer-focus-visible:outline-2 peer-focus-visible:outline-white peer-focus-visible:outline-offset-[3px]" />
            S&amp;P 10
          </label>
          <span className="inline-flex items-center gap-[6px]">
            <span
              className="grid h-[14px] w-[14px] place-items-center rounded-[3px] bg-[#F5C451] text-[10px] font-extrabold text-black"
              aria-hidden="true"
            >
              ✓
            </span>
            個別銘柄（選択中 {visibleStocks.length}/{stocks.length}）
          </span>
        </div>
      </div>
      <div className="mt-[5px] w-full max-[640px]:w-[680px] max-[640px]:max-w-full max-[640px]:overflow-x-auto">
        <svg
          className="block min-h-[190px] w-full overflow-visible max-[640px]:min-w-[650px]"
          viewBox="0 0 830 340"
          role="img"
          aria-label="S&P 10と選択した銘柄の株価推移"
        >
          <defs>
            <linearGradient id="chartArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#F5C451" stopOpacity=".2" />
              <stop offset="1" stopColor="#F5C451" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ChartGrid />
          <ChartArea />
          <StockSeries stocks={stocks} visibleStocks={visibleStocks} />
          {showIndex && <IndexSeries />}
        </svg>
      </div>
    </section>
  );
}
