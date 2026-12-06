type PerformanceBadgeProps = {
  performance: number | null;
};

const PERFORMANCE_CONFIG: Record<
  number,
  { symbol: string; label: string; className: string }
> = {
  1: {
    symbol: "↑↑",
    label: "絶好調",
    className: "border-white bg-black text-white",
  },
  2: {
    symbol: "↑",
    label: "好調",
    className: "border-white bg-black text-white",
  },
  3: {
    symbol: "→",
    label: "普通・やや不調",
    className: "border-white bg-black text-white",
  },
  4: {
    symbol: "↓",
    label: "不調",
    className: "border-white bg-black text-white",
  },
  5: {
    symbol: "↓↓",
    label: "異常な好業績",
    className: "border-white bg-black text-white",
  },
};

export default function PerformanceBadge({
  performance,
}: PerformanceBadgeProps) {
  const config = performance === null ? null : PERFORMANCE_CONFIG[performance];

  if (config === null) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-white px-3 py-[6px] text-[11px] font-bold text-white">
        業績未生成
      </span>
    );
  }

  if (config === undefined) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-[6px] text-[11px] font-bold ${config.className}`}
      title={`業績: ${config.label}`}
    >
      <span
        className="grid h-5 w-5 place-items-center rounded-full border border-current text-[13px] leading-none"
        aria-hidden="true"
      >
        {config.symbol}
      </span>
      {config.label}
    </span>
  );
}
