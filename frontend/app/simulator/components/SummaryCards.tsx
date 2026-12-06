import styles from "./SummaryCards.module.css";

const metrics = [
  { label: "総資産", value: "¥1,048,750", icon: "coins" },
  { label: "損益", value: "+¥48,750", icon: "trend" },
  { label: "経過時間", value: "03:18", icon: "clock" },
];

export default function SummaryCards() {
  return (
    <section className={styles.grid} aria-label="ゲームの状況">
      {metrics.map((metric, index) => (
        <article className={styles.card} key={metric.label}>
          <span className={`${styles.icon} ${index === 1 ? styles.gain : ""} ${index === 2 ? styles.clockIcon : ""}`} aria-hidden="true">
            {metric.icon === "coins" ? (
              <svg viewBox="0 0 40 40"><ellipse cx="20" cy="8" rx="12" ry="5" /><path d="M8 8v6c0 3 5 5 12 5s12-2 12-5V8M8 16v6c0 3 5 5 12 5s12-2 12-5v-6M8 24v6c0 3 5 5 12 5s12-2 12-5v-6" /></svg>
            ) : metric.icon === "trend" ? (
              <svg viewBox="0 0 40 40"><path d="m5 28 10-10 7 6 13-15M27 9h8v8M7 34h27" /></svg>
            ) : (
              <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" /><path d="M20 10v11l8 5" /></svg>
            )}
          </span>
          <div>
            <p className={styles.label}>{metric.label}</p>
            <p className={`${styles.value} ${index === 1 ? styles.positive : ""}`}>{metric.value}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
