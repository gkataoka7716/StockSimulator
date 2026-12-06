const metrics = [
  { label: "総資産", value: "¥1,048,750", icon: "coins" },
  { label: "損益", value: "+¥48,750", icon: "trend" },
  { label: "経過時間", value: "03:18", icon: "clock" },
];

export default function SummaryCards() {
  return (
    <section className="grid grid-cols-3 gap-[10px] max-[620px]:grid-cols-1" aria-label="ゲームの状況">
      {metrics.map((metric, index) => (
        <article className="flex min-h-[78px] items-center gap-[18px] rounded-[13px] border border-[#124b81] bg-[linear-gradient(115deg,#072244f5,#03132bf0)] px-6 py-[10px] shadow-[inset_0_0_20px_rgb(0_110_255_/_7%)] max-[620px]:min-h-[66px] max-[620px]:px-4 max-[620px]:py-[9px]" key={metric.label}>
          <span className="w-[46px] flex-[0_0_46px] text-[#168df1] max-[620px]:w-[38px] max-[620px]:flex-[0_0_38px]" aria-hidden="true">
            {metric.icon === "coins" ? (
              <svg className="block w-full fill-[#168df1] stroke-[#168df1] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]" viewBox="0 0 40 40"><ellipse cx="20" cy="8" rx="12" ry="5" /><path d="M8 8v6c0 3 5 5 12 5s12-2 12-5V8M8 16v6c0 3 5 5 12 5s12-2 12-5v-6M8 24v6c0 3 5 5 12 5s12-2 12-5v-6" /></svg>
            ) : metric.icon === "trend" ? (
              <svg className="block w-full fill-none stroke-[#168df1] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]" viewBox="0 0 40 40"><path d="m5 28 10-10 7 6 13-15M27 9h8v8M7 34h27" /></svg>
            ) : (
              <svg className="block w-full fill-none stroke-[#168df1] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" /><path d="M20 10v11l8 5" /></svg>
            )}
          </span>
          <div>
            <p className="m-0 text-[13px] text-[#b8cce8]">{metric.label}</p>
            <p className={`mb-0 mt-[2px] text-[clamp(18px,2.1vw,25px)] font-[750] tracking-[0.01em] text-[#f0f5ff] tabular-nums ${index === 1 ? "text-[#02d889]" : ""}`}>{metric.value}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
