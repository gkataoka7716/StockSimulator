import type { Stock } from "./simulatorData";

type HoldingsPanelProps = {
  stocks: Stock[];
};

export default function HoldingsPanel({ stocks }: HoldingsPanelProps) {
  return (
    <section className="h-[170px] min-w-0 overflow-hidden rounded-[14px] border border-[#F5C451] bg-black px-[14px] py-2 max-[640px]:h-[210px]">
      <h2 className="mb-[5px] mt-0 text-[15px]">
        <span className="mr-[7px] text-[#F5C451]" aria-hidden="true">
          ★
        </span>
        保有銘柄（10社）
      </h2>
      <ul className="m-0 grid grid-flow-col grid-cols-2 grid-rows-[repeat(5,auto)] gap-x-3 list-none p-0 max-[500px]:grid-flow-row max-[500px]:grid-cols-1 max-[500px]:grid-rows-[auto]">
        {stocks.map((stock) => (
          <li
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-[7px] border-b border-white py-[3px] text-[11px] text-white"
            key={stock.id}
          >
            <span className="flex min-w-0 items-center gap-[7px] overflow-hidden text-ellipsis whitespace-nowrap">
              <i
                className="h-[10px] w-[10px] flex-[0_0_10px] rounded-full"
                style={{ backgroundColor: stock.color }}
              />
              {stock.name}
            </span>
            <strong className="whitespace-nowrap text-[11px] text-white tabular-nums">
              ¥{stock.price.toLocaleString("ja-JP")}
            </strong>
            <span
              className={`min-w-10 text-right font-bold ${stock.change > 0 ? "text-[#ef4444]" : stock.change < 0 ? "text-[#3b82f6]" : "text-white"}`}
            >
              {stock.change >= 0 ? "+" : ""}
              {stock.change.toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
