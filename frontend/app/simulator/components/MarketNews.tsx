import styles from "./MarketNews.module.css";
import { news } from "./simulatorData";

export default function MarketNews() {
  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}><span aria-hidden="true">▤</span> 市場ニュース</h2>
      <ul className={styles.list}>
        {news.map((item) => (
          <li key={item.headline}>
            <span className={styles.badge}>{item.category}</span>
            <p>{item.headline}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
