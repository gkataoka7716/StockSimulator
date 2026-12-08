import { type Stock, type StockPoint } from "./simulatorData";

type PerformanceChartProps = {
  stocks: Stock[];
  visibleStocks: string[];
  showIndex: boolean;
  onShowIndexChange: (visible: boolean) => void;
};

const plotLeft = 50;
const plotRight = 800;
const plotTop = 20;
const plotBottom = 300;
const gameDurationSeconds = 600;
type ValueRange = {
  minimum: number;
  maximum: number;
};
const xAt = (elapsedSeconds: number) =>
  plotLeft +
  (Math.min(elapsedSeconds, gameDurationSeconds) / gameDurationSeconds) *
    (plotRight - plotLeft);
const toPoints = (points: StockPoint[], yAt: (value: number) => number) =>
  points
    .map((point) => `${xAt(point.elapsedSeconds)},${yAt(point.changePercent)}`)
    .join(" ");

function getValueRange(stocks: Stock[], showIndex: boolean) {
  const values = stocks
    .filter((stock) => stock.chart.length > 0)
    .flatMap((stock) => stock.chart.map((point) => point.changePercent));
  if (showIndex) {
    values.push(...getIndexPoints(stocks).map((point) => point.changePercent));
  }
  const minimum = Math.min(0, ...values);
  const maximum = Math.max(0, ...values);
  const padding = Math.max(1, (maximum - minimum) * 0.1);
  return { minimum: minimum - padding, maximum: maximum + padding };
}

function ChartGrid({
  yAt,
  valueRange,
}: {
  yAt: (value: number) => number;
  valueRange: ValueRange;
}) {
  const yTicks = Array.from({ length: 5 }, (_, index) => {
    return (
      valueRange.maximum -
      ((valueRange.maximum - valueRange.minimum) * index) / 4
    );
  });
  const times = Array.from({ length: 11 }, (_, index) => ({
    label: `${index}:00`,
    elapsedSeconds: index * 60,
  }));

  return (
    <>
      {yTicks.map((tick) => (
        <g key={tick}>
          <line
            x1={plotLeft}
            x2={plotRight}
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
            {tick.toFixed(1)}%
          </text>
        </g>
      ))}
      {times.map(({ label, elapsedSeconds }) => (
        <g key={label}>
          <line
            x1={xAt(elapsedSeconds)}
            x2={xAt(elapsedSeconds)}
            y1={plotTop}
            y2={plotBottom}
            className="stroke-white [stroke-width:1]"
          />
          <text
            x={xAt(elapsedSeconds)}
            y="324"
            textAnchor="middle"
            className="fill-white [font-family:Arial,sans-serif] [font-size:13px]"
          >
            {label}
          </text>
        </g>
      ))}
    </>
  );
}

function StockSeries({
  stocks,
  visibleStocks,
  yAt,
}: Pick<PerformanceChartProps, "stocks" | "visibleStocks"> & {
  yAt: (value: number) => number;
}) {
  const visibleSeries = stocks.filter(
    (stock) => visibleStocks.includes(stock.id) && stock.chart.length > 0,
  );

  return (
    <>
      {visibleSeries.map((stock) => (
        <polyline
          key={stock.id}
          points={toPoints(stock.chart, yAt)}
          fill="none"
          stroke={stock.color}
          strokeWidth="1.8"
          strokeOpacity=".76"
        />
      ))}
    </>
  );
}

function getIndexPoints(stocks: Stock[]): StockPoint[] {
  const elapsedTimes = [
    ...new Set(
      stocks.flatMap((stock) =>
        stock.chart.map((point) => point.elapsedSeconds),
      ),
    ),
  ].sort((first, second) => first - second);

  return elapsedTimes.map((elapsedSeconds) => {
    const companyReturns = stocks.flatMap((stock) => {
      const currentPoint = stock.chart
        .filter((point) => point.elapsedSeconds <= elapsedSeconds)
        .at(-1);
      return currentPoint ? [currentPoint.changePercent] : [];
    });
    const averageReturn = companyReturns.length
      ? companyReturns.reduce((total, value) => total + value, 0) /
        companyReturns.length
      : 0;
    return { elapsedSeconds, changePercent: averageReturn };
  });
}

function IndexSeries({
  points,
  yAt,
}: {
  points: StockPoint[];
  yAt: (value: number) => number;
}) {
  return (
    <>
      <polyline
        points={toPoints(points, yAt)}
        fill="none"
        stroke="#F5C451"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {points.map((point) => (
        <circle
          key={point.elapsedSeconds}
          cx={xAt(point.elapsedSeconds)}
          cy={yAt(point.changePercent)}
          r="5"
          fill="#F5C451"
          stroke="black"
          strokeWidth="2"
        />
      ))}
    </>
  );
}

export default function PerformanceChart({
  stocks,
  visibleStocks,
  showIndex,
  onShowIndexChange,
}: PerformanceChartProps) {
  const indexPoints = getIndexPoints(stocks);
  const valueRange = getValueRange(stocks, showIndex);
  const yAt = (value: number) =>
    plotBottom -
    ((value - valueRange.minimum) / (valueRange.maximum - valueRange.minimum)) *
      (plotBottom - plotTop);

  return (
    <section className="h-[350px] min-w-0 overflow-hidden rounded-[14px] border border-[#F5C451] bg-black px-[14px] pb-2 pt-3 max-[640px]:h-[260px] max-[640px]:px-[9px] max-[640px]:pb-[7px] max-[640px]:pt-[11px]">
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
      <div className="mt-[5px] h-[290px] w-full max-[640px]:h-[205px] max-[640px]:w-full max-[640px]:overflow-hidden">
        <svg
          className="block h-full w-full overflow-visible"
          viewBox="0 0 830 340"
          role="img"
          aria-label="S&P 10と選択した銘柄の株価推移"
        >
          <ChartGrid yAt={yAt} valueRange={valueRange} />
          <StockSeries
            stocks={stocks}
            visibleStocks={visibleStocks}
            yAt={yAt}
          />
          {showIndex && <IndexSeries points={indexPoints} yAt={yAt} />}
        </svg>
      </div>
    </section>
  );
}
