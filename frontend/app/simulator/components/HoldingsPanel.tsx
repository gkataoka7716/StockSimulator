import styles from "./HoldingsPanel.module.css";
import { stocks } from "./simulatorData";

export default function HoldingsPanel() {
  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}><span aria-hidden="true">★</span> 保有銘柄（10社）</h2>
      <ul className={styles.list}>
        {stocks.map((stock) => (
          <li key={stock.id}>
            <span className={styles.name}>
              <i style={{ backgroundColor: stock.color }} />
              {stock.name}
            </span>
            <strong>¥{stock.price.toLocaleString("ja-JP")}</strong>
            <span className={stock.change >= 0 ? styles.positive : styles.negative}>
              {stock.change >= 0 ? "+" : ""}{stock.change.toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
