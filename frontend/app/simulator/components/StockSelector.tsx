import { stocks } from "./simulatorData";

type StockSelectorProps = {
  visibleStocks: string[];
  onVisibleStocksChange: (ids: string[]) => void;
};

export default function StockSelector({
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
    <aside className="min-w-0 rounded-[14px] border border-[#124b81] bg-[linear-gradient(145deg,rgb(5_26_55_/_97%),rgb(3_17_39_/_97%))] px-[13px] pb-[10px] pt-[13px] shadow-[inset_0_0_18px_rgb(0_117_255_/_6%)]" aria-label="チャートに表示する銘柄">
      <h2 className="mb-[9px] mt-0 flex items-center gap-[10px] text-[15px]">
        <span className="text-[21px] leading-none text-[#21a8ff]" aria-hidden="true">▮</span>
        表示銘柄
      </h2>
      <ul className="m-0 grid list-none gap-0 p-0 max-[640px]:grid-cols-2 max-[640px]:gap-x-2">
        {stocks.map((stock) => (
          <li key={stock.id}>
            <label className="flex min-h-[26px] cursor-pointer items-center gap-[9px] text-[12px] text-[#dce8f8]">
              <input
                type="checkbox"
                className="m-0 h-4 w-4 flex-[0_0_16px] cursor-pointer accent-[#168df1]"
                checked={visibleStocks.includes(stock.id)}
                onChange={() => toggleStock(stock.id)}
              />
              <span className="h-[10px] w-[10px] flex-[0_0_10px] rounded-full" style={{ backgroundColor: stock.color }} />
              <span>{stock.name}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-[10px] flex gap-[6px]">
        <button className="flex-1 cursor-pointer rounded-[7px] border border-[#1685d1] bg-[#09284c] px-1 py-[7px] text-[11px] font-bold text-[#e4f1ff] hover:bg-[#0c3c6b]" type="button" onClick={() => onVisibleStocksChange(stocks.map((stock) => stock.id))}>
          すべて表示
        </button>
        <button className="flex-1 cursor-pointer rounded-[7px] border border-[#1685d1] bg-[#09284c] px-1 py-[7px] text-[11px] font-bold text-[#e4f1ff] hover:bg-[#0c3c6b]" type="button" onClick={() => onVisibleStocksChange([])}>
          すべて非表示
        </button>
      </div>
      <span className="mt-[7px] block text-right text-[10px] text-[#8ca9c8]" aria-live="polite">
        {visibleStocks.length}/{stocks.length} 銘柄を表示中
      </span>
      <span className="sr-only text-[10px] text-[#8ca9c8]">{allVisible ? "全銘柄表示中" : ""}</span>
    </aside>
  );
}
