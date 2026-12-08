import type { MarketEvent } from "../../hooks/useStockApi";

type MarketNewsProps = {
  events: MarketEvent[];
};

export default function MarketNews({ events }: MarketNewsProps) {
  return (
    <section className="min-w-0 rounded-[14px] border border-[#F5C451] bg-black px-[14px] py-3">
      <h2 className="mb-[10px] mt-0 text-[15px]">
        <span className="mr-[7px] text-[#F5C451]" aria-hidden="true">
          ▤
        </span>
        市場ニュース
      </h2>
      <ul className="m-0 grid list-none gap-[9px] p-0">
        {events.map((item) => (
          <li
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[10px]"
            key={`${item.elapsed_seconds}-${item.target}-${item.name}`}
          >
            <span
              className={`whitespace-nowrap rounded-[6px] px-2 py-1 text-[11px] font-[750] text-white ${item.sentiment === "positive" ? "bg-[#ef4444]" : "bg-[#3b82f6]"}`}
            >
              {item.category}
            </span>
            <p className="m-0 overflow-hidden text-ellipsis whitespace-nowrap text-[11px] text-white">
              {item.name}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
