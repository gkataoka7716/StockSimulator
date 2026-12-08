import Link from "next/link";

type SimulationEndModalProps = {
  netAssets: number;
  profitLoss: number;
};

export default function SimulationEndModal({
  netAssets,
  profitLoss,
}: SimulationEndModalProps) {
  const formattedProfitLoss = `${profitLoss > 0 ? "+" : profitLoss < 0 ? "-" : ""}¥${Math.abs(
    profitLoss,
  ).toLocaleString("ja-JP")}`;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4">
      <section
        className="w-full max-w-md rounded-2xl border border-[#F5C451] bg-black p-7 text-center shadow-[0_0_40px_rgba(245,196,81,0.2)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="simulation-end-title"
      >
        <p className="mb-2 mt-0 text-sm font-bold tracking-[0.2em] text-[#F5C451]">
          CHALLENGE COMPLETE
        </p>
        <h2
          className="mb-6 mt-0 text-2xl font-extrabold text-white"
          id="simulation-end-title"
        >
          10分間のシミュレーション終了
        </h2>
        <dl className="mb-7 grid gap-3 text-left">
          <div className="flex items-center justify-between rounded-lg border border-white/20 px-4 py-3">
            <dt className="text-sm text-white/80">純資産</dt>
            <dd className="m-0 text-xl font-bold tabular-nums text-white">
              ¥{netAssets.toLocaleString("ja-JP")}
            </dd>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/20 px-4 py-3">
            <dt className="text-sm text-white/80">損益</dt>
            <dd
              className={`m-0 text-xl font-bold tabular-nums ${
                profitLoss > 0
                  ? "text-[#ef4444]"
                  : profitLoss < 0
                    ? "text-[#3b82f6]"
                    : "text-white"
              }`}
            >
              {formattedProfitLoss}
            </dd>
          </div>
        </dl>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#F5C451] px-6 font-bold text-black hover:bg-[#ffda79] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          href="/home"
          autoFocus
        >
          ホームに戻る
        </Link>
      </section>
    </div>
  );
}
