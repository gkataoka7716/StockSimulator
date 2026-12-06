import type { Company } from "./companyData";

const focusRingClass =
  "focus-visible:[outline:3px_solid_#2563eb] focus-visible:outline-offset-[3px]";

type SelectedCompaniesPanelProps = {
  companies: Company[];
  selectedCount: number;
  maxSelection: number;
  onRemove: (companyId: string) => void;
};

export default function SelectedCompaniesPanel({
  companies,
  selectedCount,
  maxSelection,
  onRemove,
}: SelectedCompaniesPanelProps) {
  return (
    <section
      className="sticky top-3 z-[2] mb-6 rounded-[14px] border border-[#dce5f4] bg-[rgb(255_255_255_/_96%)] px-[18px] py-4 shadow-[0_8px_24px_rgba(34,49,82,0.08)] backdrop-blur-[8px]"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="m-0 text-[16px]">選択した銘柄</h2>
          <p className="mb-0 mt-[5px] text-[12px] text-[#788398]">
            <strong className="text-[14px] text-[#172033]">
              {selectedCount} / {maxSelection}
            </strong>{" "}
            社選択中
          </p>
        </div>
        <span className="rounded-full bg-[#f0f4fb] px-[10px] py-[6px] text-[11px] font-bold text-[#647087]">
          最大{maxSelection}社
        </span>
      </div>

      {companies.length > 0 ? (
        <ul className="mb-0 ml-0 mt-3 flex list-none flex-wrap gap-2 p-0">
          {companies.map((company) => (
            <li key={company.id}>
              <button
                type="button"
                className={`${focusRingClass} inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-[10px] py-[6px] text-[12px] text-[#1d4ed8]`}
                onClick={() => onRemove(company.id)}
                aria-label={`${company.name}の選択を解除`}
              >
                {company.name}
                <span className="text-[16px] leading-none" aria-hidden="true">
                  ×
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-0 mt-[11px] text-[12px] text-[#8a94a6]">
          企業カードを選択すると、ここに表示されます。
        </p>
      )}
    </section>
  );
}
