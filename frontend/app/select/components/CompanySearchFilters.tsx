import { industries } from "./companyData";

type CompanySearchFiltersProps = {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  selectedIndustry: string;
  onIndustryChange: (industry: string) => void;
};

export default function CompanySearchFilters({
  searchQuery,
  onSearchQueryChange,
  selectedIndustry,
  onIndustryChange,
}: CompanySearchFiltersProps) {
  return (
    <section
      className="mb-[18px] grid grid-cols-[minmax(0,1fr)_220px] gap-3 max-[560px]:grid-cols-1"
      aria-label="銘柄の検索と絞り込み"
    >
      <label>
        <span className="sr-only">企業名で検索</span>
        <input
          type="search"
          placeholder="企業名で検索"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          className="min-h-[46px] w-full rounded-[10px] border border-[#F5C451] bg-black px-[14px] text-white [font:inherit] focus:[outline:3px_solid_#F5C451]"
        />
      </label>
      <label>
        <span className="sr-only">業種で絞り込む</span>
        <select
          value={selectedIndustry}
          onChange={(event) => onIndustryChange(event.target.value)}
          className="min-h-[46px] w-full rounded-[10px] border border-[#F5C451] bg-black px-[14px] text-white [font:inherit] focus:[outline:3px_solid_#F5C451]"
        >
          <option>すべての業種</option>
          {industries.map((industry) => (
            <option key={industry}>{industry}</option>
          ))}
        </select>
      </label>
    </section>
  );
}
