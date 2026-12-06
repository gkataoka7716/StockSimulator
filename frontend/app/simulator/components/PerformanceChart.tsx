import styles from "./PerformanceChart.module.css";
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
    <section className={styles.panel}>
      <div className={styles.header}>
        <h2><span aria-hidden="true">⌁</span> S&amp;P 10 INDEX / 個別株価チャート</h2>
        <div className={styles.legend}>
          <label className={styles.indexLegend}>
            <input
              type="checkbox"
              checked={showIndex}
              onChange={(event) => onShowIndexChange(event.target.checked)}
            />
            <span className={styles.indexKey} />
            S&amp;P 10
          </label>
          <span className={styles.selectedLabel}>
            <span className={styles.checkedMark} aria-hidden="true">✓</span>
            個別銘柄（選択中 {visibleStocks.length}/10）
          </span>
        </div>
      </div>
      <div className={styles.plot}>
        <svg viewBox="0 0 830 340" role="img" aria-label="S&P 10と選択した銘柄の株価推移">
          <defs>
            <linearGradient id="chartArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#10aaff" stopOpacity=".25" />
              <stop offset="1" stopColor="#10aaff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {yTicks.map((tick) => (
            <g key={tick}>
              <line x1="50" x2="800" y1={yAt(tick)} y2={yAt(tick)} className={styles.gridLine} />
              <text x="5" y={yAt(tick) + 4} className={styles.axisLabel}>
                {tick > 0 ? "+" : ""}{tick}%
              </text>
            </g>
          ))}
          {times.map((time, index) => (
            <g key={time}>
              <line x1={xAt(index)} x2={xAt(index)} y1="20" y2="300" className={styles.gridLine} />
              <text x={xAt(index)} y="324" textAnchor="middle" className={styles.axisLabel}>{time}</text>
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
              <rect x={xAt(10) - 31} y={yAt(indexChart[10]) - 42} width="62" height="26" rx="10" className={styles.valueTag} />
              <text x={xAt(10)} y={yAt(indexChart[10]) - 24} textAnchor="middle" className={styles.valueText}>+5.1%</text>
            </>
          )}
        </svg>
      </div>
    </section>
  );
}
