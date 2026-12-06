import { news } from "./simulatorData";

export default function MarketNews() {
  return (
    <section className="min-w-0 rounded-[14px] border border-[#124b81] bg-[linear-gradient(145deg,rgb(5_26_55_/_97%),rgb(3_17_39_/_97%))] px-[14px] py-3">
      <h2 className="mb-[10px] mt-0 text-[15px]"><span className="mr-[7px] text-[#8dcaff]" aria-hidden="true">▤</span>市場ニュース</h2>
      <ul className="m-0 grid list-none gap-[9px] p-0">
        {news.map((item, index) => (
          <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[10px]" key={item.headline}>
            <span className={`whitespace-nowrap rounded-[6px] px-2 py-1 text-[11px] font-[750] text-white ${index === 1 ? "bg-[linear-gradient(110deg,#148dea,#0763bd)]" : index === 2 ? "bg-[linear-gradient(110deg,#51739c,#315479)]" : "bg-[linear-gradient(110deg,#16b676,#168f6b)]"}`}>{item.category}</span>
            <p className="m-0 overflow-hidden text-ellipsis whitespace-nowrap text-[11px] text-[#dce8f7]">{item.headline}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
