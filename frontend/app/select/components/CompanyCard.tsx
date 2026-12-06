import type { Company } from "./companyData";

const focusRingClass =
  "focus-visible:[outline:3px_solid_#2563eb] focus-visible:outline-offset-[3px]";
const companyCardClass = [
  "flex min-h-[188px] w-full flex-col items-stretch rounded-[12px] border border-[#e3e8f0] bg-white p-[13px] text-left text-[#172033]",
  "transition-[border-color,background-color,box-shadow,transform] duration-[140ms] ease-[ease] enabled:hover:-translate-y-0.5 enabled:hover:border-[#93b4f7] enabled:hover:shadow-[0_8px_20px_rgba(34,49,82,0.08)]",
  "disabled:cursor-not-allowed disabled:bg-[#f8f9fc] disabled:text-[#8791a3] disabled:opacity-[0.72] aria-pressed:border-[#2563eb] aria-pressed:bg-[#f2f7ff] aria-pressed:shadow-[inset_0_0_0_1px_#2563eb] motion-reduce:transition-none",
].join(" ");
const selectionMarkClass = [
  "grid h-[22px] w-[22px] flex-[0_0_auto] place-items-center rounded-full border border-[#dce3ee] text-[14px] text-[#647087]",
  "data-[selected=true]:border-[#2563eb] data-[selected=true]:bg-[#2563eb] data-[selected=true]:text-white",
].join(" ");

type CompanyCardProps = {
  company: Company;
  isSelected: boolean;
  isDisabled: boolean;
  onToggle: (companyId: string) => void;
};

export default function CompanyCard({
  company,
  isSelected,
  isDisabled,
  onToggle,
}: CompanyCardProps) {
  return (
    <button
      type="button"
      className={`${focusRingClass} ${companyCardClass}`}
      onClick={() => onToggle(company.id)}
      aria-pressed={isSelected}
      disabled={isDisabled}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold tracking-[0.05em] text-[#788398]">
          {company.ticker}
        </span>
        <span
          className={selectionMarkClass}
          data-selected={isSelected}
          aria-hidden="true"
        >
          {isSelected ? "✓" : "+"}
        </span>
      </span>
      <span className="mt-[9px] text-[15px] font-bold">{company.name}</span>
      <span className="mt-2 text-[19px] font-bold tracking-[-0.03em]">
        ¥{company.price.toLocaleString("ja-JP")}
      </span>
      <span className="mt-[7px] self-start rounded-full bg-[#f0f4fb] px-2 py-1 text-[10px] text-[#526179]">
        {company.industry}
      </span>
      <span className="mt-auto grid gap-[5px] pt-[10px] text-[10px] leading-[1.5] text-[#788398]">
        <span>
          業績{" "}
          <strong className="font-semibold text-[#172033]">
            {company.trend}
          </strong>
        </span>
        <span className="overflow-hidden text-ellipsis whitespace-nowrap">
          {company.news}
        </span>
      </span>
    </button>
  );
}
