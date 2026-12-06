import styles from "./StockSelector.module.css";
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
    <aside className={styles.panel} aria-label="チャートに表示する銘柄">
      <h2 className={styles.heading}>
        <span className={styles.barsIcon} aria-hidden="true">▮</span>
        表示銘柄
      </h2>
      <ul className={styles.list}>
        {stocks.map((stock) => (
          <li key={stock.id}>
            <label className={styles.stock}>
              <input
                type="checkbox"
                checked={visibleStocks.includes(stock.id)}
                onChange={() => toggleStock(stock.id)}
              />
              <span className={styles.dot} style={{ backgroundColor: stock.color }} />
              <span>{stock.name}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <button type="button" onClick={() => onVisibleStocksChange(stocks.map((stock) => stock.id))}>
          すべて表示
        </button>
        <button type="button" onClick={() => onVisibleStocksChange([])}>
          すべて非表示
        </button>
      </div>
      <span className={styles.count} aria-live="polite">
        {visibleStocks.length}/{stocks.length} 銘柄を表示中
      </span>
      <span className={styles.srOnly}>{allVisible ? "全銘柄表示中" : ""}</span>
    </aside>
  );
}
