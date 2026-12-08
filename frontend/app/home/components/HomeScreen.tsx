import ModeCard from "./ModeCard";

export default function HomeScreen() {
  return (
    <main className="mx-auto min-h-screen w-[calc(100%-32px)] max-w-[920px] bg-black py-16 text-white max-[640px]:py-10">
      <header className="mb-9 text-center">
        <h1 className="m-0 text-[clamp(32px,6vw,56px)] text-[#F5C451]">
          S&amp;P 10 Challenge
        </h1>
        <p className="mb-0 mt-[18px] text-2xl font-bold text-white">
          投資の世界へ、ようこそ
        </p>
        <p className="mb-0 mt-2 text-white">
          あなたの判断で、資産を増やしましょう！
        </p>
      </header>

      <section
        className="grid grid-cols-2 gap-6 max-[640px]:grid-cols-1"
        aria-label="ゲームモード"
      >
        <ModeCard
          icon="R"
          title="ランダム選択"
          description="100社の中からランダムに10銘柄を選んでゲームを開始します。"
          href="/confirmation?mode=random"
          actionLabel="ゲームを開始"
          variant="random"
        />
        <ModeCard
          icon="M"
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
