import type { Stock } from "./simulatorData";

type StockSelectorProps = {
  stocks: Stock[];
  visibleStocks: string[];
  onVisibleStocksChange: (ids: string[]) => void;
};

export default function StockSelector({
  stocks,
  visibleStocks,
  onVisibleStocksChange,
}: StockSelectorProps) {
  const allVisible = visibleStocks.length === stocks.length;

  function toggleStock(id: string) {
    onVisibleStocksChange(
      visibleStocks.includes(id)
        ? visibleStocks.filter((visibleId) => visibleId !== id)
        : [...visibleStocks, id],
    );
  }

  return (
    <aside
      className="min-w-0 rounded-[14px] border border-[#F5C451] bg-black px-[13px] pb-[10px] pt-[13px]"
      aria-label="チャートに表示する銘柄"
    >
      <h2 className="mb-[9px] mt-0 flex items-center gap-[10px] text-[15px]">
        <span
          className="text-[21px] leading-none text-[#F5C451]"
          aria-hidden="true"
        >
          ▮
        </span>
        表示銘柄
      </h2>
      <ul className="m-0 grid list-none gap-0 p-0 max-[640px]:grid-cols-2 max-[640px]:gap-x-2">
        {stocks.map((stock) => (
          <li key={stock.id}>
            <label className="flex min-h-[26px] cursor-pointer items-center gap-[9px] text-[12px] text-white">
              <input
                type="checkbox"
                className="m-0 h-4 w-4 flex-[0_0_16px] cursor-pointer accent-[#F5C451]"
                checked={visibleStocks.includes(stock.id)}
                onChange={() => toggleStock(stock.id)}
              />
              <span
                className="h-[10px] w-[10px] flex-[0_0_10px] rounded-full"
                style={{ backgroundColor: stock.color }}
              />
              <span>{stock.name}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-[10px] flex gap-[6px]">
        <button
          className="flex-1 cursor-pointer rounded-[7px] border border-[#F5C451] bg-[#F5C451] px-1 py-[7px] text-[11px] font-bold text-black hover:bg-black hover:text-[#F5C451]"
          type="button"
          onClick={() => onVisibleStocksChange(stocks.map((stock) => stock.id))}
        >
          すべて表示
        </button>
        <button
          className="flex-1 cursor-pointer rounded-[7px] border border-[#F5C451] bg-[#F5C451] px-1 py-[7px] text-[11px] font-bold text-black hover:bg-black hover:text-[#F5C451]"
          type="button"
          onClick={() => onVisibleStocksChange([])}
        >
          すべて非表示
        </button>
      </div>
      <span
        className="mt-[7px] block text-right text-[10px] text-white"
        aria-live="polite"
      >
        {visibleStocks.length}/{stocks.length} 銘柄を表示中
      </span>
      <span className="sr-only text-[10px] text-white">
        {allVisible ? "全銘柄表示中" : ""}
      </span>
    </aside>
  );
}
