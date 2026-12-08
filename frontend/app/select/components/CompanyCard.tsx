import type { Company } from "./companyData";
import PerformanceBadge from "../../components/PerformanceBadge";

const focusRingClass =
  "focus-visible:[outline:3px_solid_#F5C451] focus-visible:outline-offset-[3px]";
const companyCardClass = [
  "flex min-h-[188px] w-full flex-col items-stretch rounded-[12px] border border-white bg-black p-[13px] text-left text-white",
  "transition-[border-color,background-color,transform] duration-[140ms] ease-[ease] enabled:hover:-translate-y-0.5 enabled:hover:border-[#F5C451]",
  "disabled:cursor-not-allowed disabled:opacity-50 aria-pressed:border-[#F5C451] aria-pressed:bg-[#F5C451] aria-pressed:text-black motion-reduce:transition-none",
].join(" ");
const selectionMarkClass = [
  "grid h-[22px] w-[22px] flex-[0_0_auto] place-items-center rounded-full border border-white text-[14px] text-white",
  "data-[selected=true]:border-black data-[selected=true]:bg-black data-[selected=true]:text-[#F5C451]",
].join(" ");

type CompanyCardProps = {
  company: Company;
  isSelected: boolean;
  isDisabled: boolean;
  onToggle: (companyId: number) => void;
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
        <span className="text-[10px] font-bold leading-[1.5] text-white">
          {company.industry}/{company.subindustry}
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
      <span className="mt-auto grid gap-[5px] pt-[10px] text-[10px] leading-[1.5] text-white">
        <PerformanceBadge performance={company.performance} />
      </span>
    </button>
  );
}
