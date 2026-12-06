import { indexChart, stocks } from "./simulatorData";

type PerformanceChartProps = {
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

export default function PerformanceChart({
  visibleStocks,
  showIndex,
  onShowIndexChange,
}: PerformanceChartProps) {
  const visibleSeries = stocks.filter((stock) => visibleStocks.includes(stock.id));

  return (
    <section className="min-w-0 overflow-hidden rounded-[14px] border border-[#145188] bg-[linear-gradient(145deg,rgb(5_26_55_/_97%),rgb(3_17_39_/_97%))] px-[14px] pb-2 pt-3 shadow-[inset_0_0_18px_rgb(0_117_255_/_7%)] max-[640px]:px-[9px] max-[640px]:pb-[7px] max-[640px]:pt-[11px]">
      <div className="flex min-h-[31px] items-center justify-between gap-[14px] max-[900px]:items-start max-[900px]:flex-col max-[900px]:gap-2">
        <h2 className="m-0 whitespace-nowrap text-[15px] max-[640px]:text-[13px]"><span className="mr-[7px] align-[-2px] text-2xl text-[#18aaff]" aria-hidden="true">⌁</span> S&amp;P 10 INDEX / 個別株価チャート</h2>
        <div className="flex items-center gap-[14px] whitespace-nowrap text-[11px] text-[#c1d3e9] max-[640px]:flex-wrap max-[640px]:gap-[10px] max-[640px]:text-[10px]">
          <label className="flex cursor-pointer items-center gap-[6px]">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={showIndex}
              onChange={(event) => onShowIndexChange(event.target.checked)}
            />
            <span className="relative w-5 border-t-[3px] border-[#06aaff] after:absolute after:-top-[5px] after:left-[7px] after:h-[7px] after:w-[7px] after:rounded-full after:bg-[#a9eaff] after:content-[''] peer-focus-visible:outline-2 peer-focus-visible:outline-white peer-focus-visible:outline-offset-[3px]" />
            S&amp;P 10
          </label>
          <span className="inline-flex items-center gap-[6px]">
            <span className="grid h-[14px] w-[14px] place-items-center rounded-[3px] bg-[#168df1] text-[10px] font-extrabold text-white" aria-hidden="true">✓</span>
            個別銘柄（選択中 {visibleStocks.length}/10）
          </span>
        </div>
      </div>
      <div className="mt-[5px] w-full max-[640px]:w-[680px] max-[640px]:max-w-full max-[640px]:overflow-x-auto">
        <svg className="block min-h-[190px] w-full overflow-visible max-[640px]:min-w-[650px]" viewBox="0 0 830 340" role="img" aria-label="S&P 10と選択した銘柄の株価推移">
          <defs>
            <linearGradient id="chartArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#10aaff" stopOpacity=".25" />
              <stop offset="1" stopColor="#10aaff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {yTicks.map((tick) => (
            <g key={tick}>
              <line x1="50" x2="800" y1={yAt(tick)} y2={yAt(tick)} className="stroke-[#174069] [stroke-width:1]" />
              <text x="5" y={yAt(tick) + 4} className="fill-[#d6e4f7] [font-family:Arial,sans-serif] [font-size:13px]">
                {tick > 0 ? "+" : ""}{tick}%
              </text>
            </g>
          ))}
          {times.map((time, index) => (
            <g key={time}>
              <line x1={xAt(index)} x2={xAt(index)} y1="20" y2="300" className="stroke-[#174069] [stroke-width:1]" />
              <text x={xAt(index)} y="324" textAnchor="middle" className="fill-[#d6e4f7] [font-family:Arial,sans-serif] [font-size:13px]">{time}</text>
            </g>
          ))}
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
          {showIndex && (
            <>
              <polyline points={toPoints(indexChart)} fill="none" stroke="#06aaff" strokeWidth="5" strokeLinejoin="round" />
              {indexChart.map((value, index) => (
                <circle key={index} cx={xAt(index)} cy={yAt(value)} r="5" fill="#087be9" stroke="#bcecff" strokeWidth="2" />
              ))}
              <rect x={xAt(10) - 31} y={yAt(indexChart[10]) - 42} width="62" height="26" rx="10" className="fill-[#078ff3] drop-shadow-[0_0_9px_rgb(0_168_255_/_45%)]" />
              <text x={xAt(10)} y={yAt(indexChart[10]) - 24} textAnchor="middle" className="fill-white text-[14px] font-extrabold">+5.1%</text>
            </>
          )}
        </svg>
      </div>
    </section>
  );
}
