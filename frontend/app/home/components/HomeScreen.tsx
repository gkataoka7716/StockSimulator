import ModeCard from "./ModeCard";
import styles from "./HomeScreen.module.css";

export default function HomeScreen() {
  return (
    <main className={styles.home}>
      <header className={styles.header}>
        <h1>S&amp;P 10 Challenge</h1>
        <p className={styles.welcome}>投資の世界へ、ようこそ</p>
        <p className={styles.subtitle}>あなたの判断で、資産を増やしましょう！</p>
      </header>

      <section className={styles.modeContainer} aria-label="ゲームモード">
        <ModeCard
          icon="🎲"
          title="ランダム選択"
          description="100社の中からランダムに10銘柄を選んでゲームを開始します。"
          href="/game?mode=random"
          actionLabel="ゲームを開始"
          variant="random"
        />
        <ModeCard
          icon="👆"
          title="自分で選択"
          description="100社の中から好きな10銘柄を選んでゲームを開始します。"
          href="/select"
          actionLabel="銘柄を選ぶ"
          variant="manual"
        />
      </section>
    </main>
  );
}
