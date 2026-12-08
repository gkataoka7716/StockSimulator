type DashboardHeaderProps = {
  remainingSeconds: number;
};

export default function DashboardHeader({
  remainingSeconds,
}: DashboardHeaderProps) {
  const minutes = Math.floor(remainingSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (remainingSeconds % 60).toString().padStart(2, "0");

  return (
    <header className="mx-1 mb-[10px] flex min-h-12 items-center justify-between gap-4 max-[480px]:items-start">
      <h1 className="m-0 flex items-center gap-3 text-[clamp(20px,3vw,31px)] font-extrabold italic tracking-[-0.04em] text-white max-[480px]:gap-[6px] max-[480px]:text-[18px]">
        <svg
          className="w-12 flex-[0_0_48px] fill-none stroke-[#F5C451] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3] max-[480px]:w-[34px] max-[480px]:flex-[0_0_34px]"
          viewBox="0 0 48 42"
          aria-hidden="true"
        >
          <path d="M4 35h40M6 29l9-8 7 5 9-12 5 4 8-11" />
          <path d="M36 7h8v8M10 35V27m10 8V23m10 12V18m10 17V11" />
        </svg>
        <span>
          S&amp;P 10 <em className="text-[#F5C451]">Challenge</em>
        </span>
      </h1>
      <div className="flex items-center gap-2 whitespace-nowrap rounded-[15px] border border-[#F5C451] bg-black px-[13px] py-[7px] text-[13px] text-white max-[480px]:gap-[5px] max-[480px]:p-[7px] max-[480px]:text-[10px]">
        <svg
          className="w-[25px] fill-none stroke-[#F5C451] [stroke-linecap:round] [stroke-width:2] max-[480px]:w-5"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6.5V12l4 2.5" />
        </svg>
        <span>残り時間</span>
        <time
          className="text-[19px] text-white tabular-nums max-[480px]:text-[15px]"
          dateTime={`PT${remainingSeconds}S`}
          aria-label={`残り時間 ${minutes}分${seconds}秒`}
        >
          {minutes}:{seconds}
        </time>
      </div>
    </header>
  );
}
