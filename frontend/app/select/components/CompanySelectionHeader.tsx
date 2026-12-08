import Link from "next/link";

const focusRingClass =
  "focus-visible:[outline:3px_solid_#F5C451] focus-visible:outline-offset-[3px]";

export default function CompanySelectionHeader() {
  return (
    <header className="mb-[25px]">
      <Link
        className={`${focusRingClass} mb-[25px] inline-block text-[13px] text-white no-underline hover:text-[#F5C451]`}
        href="/home"
      >
        ← ホームに戻る
      </Link>
      <p className="mb-[7px] mt-0 text-[11px] font-bold tracking-[0.13em] text-[#F5C451]">
        S&amp;P 10 CHALLENGE
      </p>
      <h1 className="m-0 text-[clamp(28px,4vw,38px)] tracking-[-0.04em]">
        銘柄を選択
      </h1>
      <p className="mb-0 mt-[9px] text-[14px] text-white">
        投資したい企業を10社選んでください。
      </p>
    </header>
  );
}
