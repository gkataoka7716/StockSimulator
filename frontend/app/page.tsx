const marketSummary = [
  { label: "総資産", value: "¥1,000,000", change: "シミュレーション開始残高" },
  { label: "保有銘柄", value: "0", change: "銘柄を選んで取引を始めましょう" },
  { label: "損益", value: "¥0", change: "取引に応じて更新されます" },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Stock Simulator ホーム">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>Stock Simulator</span>
        </a>
        <span className="account-label">デモアカウント</span>
      </header>

      <section className="hero">
        <p className="eyebrow">LEARN BY SIMULATING</p>
        <h1>投資を、もっと身近に。</h1>
        <p className="hero-copy">
          仮想資金で株式取引を体験して、あなたのペースで投資を学びましょう。
        </p>
      </section>

      <section className="dashboard" aria-labelledby="summary-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR PORTFOLIO</p>
            <h2 id="summary-heading">資産サマリー</h2>
          </div>
          <span className="market-status">
            <span className="status-dot" aria-hidden="true" />
            シミュレーション
          </span>
        </div>

        <div className="summary-grid">
          {marketSummary.map((item) => (
            <article className="summary-card" key={item.label}>
              <p className="card-label">{item.label}</p>
              <p className="card-value">{item.value}</p>
              <p className="card-note">{item.change}</p>
            </article>
          ))}
        </div>

        <div className="empty-state">
          <div className="chart-icon" aria-hidden="true">
            ↗
          </div>
          <h3>最初の取引を始めましょう</h3>
          <p>銘柄一覧から気になる企業を見つけて、ポートフォリオに追加できます。</p>
          <button className="primary-button" type="button" disabled>
            銘柄一覧（準備中）
          </button>
        </div>
      </section>

      <footer className="footer">
        このアプリは学習用のシミュレーターです。実際の取引や投資助言ではありません。
      </footer>
    </main>
  );
}
