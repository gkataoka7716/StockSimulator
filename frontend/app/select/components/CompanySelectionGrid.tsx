import type { Company } from "./companyData";
import CompanyCard from "./CompanyCard";
import { MAX_SELECTION } from "./companyData";

type CompanySelectionGridProps = {
  companies: Company[];
  selectedIds: number[];
  loading: boolean;
  error: string;
  invalidPriceRange: boolean;
  onToggle: (companyId: number) => void;
};

export default function CompanySelectionGrid({
  companies,
  selectedIds,
  loading,
  error,
  invalidPriceRange,
  onToggle,
}: CompanySelectionGridProps) {
  return (
    <section className="min-w-0" aria-label="企業一覧">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="m-0 text-[16px]">企業一覧</h2>
        <span className="text-[12px] text-white">
          検索結果：{companies.length} 社
        </span>
      </div>
      {invalidPriceRange && (
        <p className="mb-3 mt-0 text-[12px] text-[#F5C451]" role="alert">
          株価の範囲を正しく入力してください。
        </p>
      )}
      {loading ? (
        <p className="m-0 rounded-[12px] border border-[#F5C451] px-4 py-9 text-center text-[13px]">
          企業一覧を読み込んでいます...
        </p>
      ) : error ? (
        <p
          className="m-0 rounded-[12px] border border-[#F5C451] px-4 py-9 text-center text-[13px] text-[#F5C451]"
          role="alert"
        >
          {error}
        </p>
      ) : companies.length > 0 ? (
        <ul className="mb-0 ml-0 grid list-none grid-cols-[repeat(5,minmax(0,1fr))] gap-3 p-0 max-[1050px]:grid-cols-[repeat(4,minmax(0,1fr))] max-[760px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[560px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[560px]:gap-[9px]">
          {companies.map((company) => {
            const isSelected = selectedIds.includes(company.id);
            const isSelectionFull =
              selectedIds.length >= MAX_SELECTION && !isSelected;
            return (
              <li key={company.id}>
                <CompanyCard
                  company={company}
                  isSelected={isSelected}
                  isDisabled={isSelectionFull}
                  onToggle={onToggle}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="m-0 rounded-[12px] border border-dashed border-[#F5C451] px-4 py-9 text-center text-[13px] text-white">
          条件に一致する企業が見つかりませんでした。
        </p>
      )}
    </section>
  );
}
