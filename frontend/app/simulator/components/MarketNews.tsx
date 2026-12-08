import type { MarketEvent } from "../../hooks/useStockApi";

type MarketNewsProps = {
  events: MarketEvent[];
};

export default function MarketNews({ events }: MarketNewsProps) {
  const latestEvent = events[0];

  return (
    <section className="h-[166px] min-w-0 overflow-hidden rounded-[13px] border border-[#F5C451] bg-black px-5 py-4 max-[620px]:px-3">
      <h2 className="mb-[12px] mt-0 text-[18px]">
        <span className="mr-[7px] text-[#F5C451]" aria-hidden="true">
          ▤
        </span>
        市場ニュース
      </h2>
      {latestEvent ? (
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-[10px]">
          <span
            className={`whitespace-nowrap rounded-[6px] px-3 py-2 text-[14px] font-[750] text-white ${latestEvent.sentiment === "positive" ? "bg-[#ef4444]" : "bg-[#3b82f6]"}`}
          >
            {latestEvent.category}
          </span>
          <p className="m-0 text-[16px] leading-[1.6] text-white max-[620px]:text-[13px]">
            {latestEvent.name}
          </p>
        </div>
      ) : (
        <p className="m-0 text-[12px] text-[#b8b8b8]">
          ニュース発表を待っています
        </p>
      )}
    </section>
  );
}
