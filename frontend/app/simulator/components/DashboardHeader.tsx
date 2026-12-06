import styles from "./DashboardHeader.module.css";

export default function DashboardHeader() {
  return (
    <header className={styles.header}>
      <h1 className={styles.brand}>
        <svg viewBox="0 0 48 42" aria-hidden="true">
          <path d="M4 35h40M6 29l9-8 7 5 9-12 5 4 8-11" />
          <path d="M36 7h8v8M10 35V27m10 8V23m10 12V18m10 17V11" />
        </svg>
        <span>S&amp;P 10 <em>Challenge</em></span>
      </h1>
      <div className={styles.timer}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6.5V12l4 2.5" />
        </svg>
        <span>残り時間</span>
        <strong>06:42</strong>
      </div>
    </header>
  );
}
