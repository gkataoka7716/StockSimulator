import type { Company } from "./companyData";
import { MAX_SELECTION } from "./companyData";

const focusRingClass =
  "focus-visible:[outline:3px_solid_#F5C451] focus-visible:outline-offset-[3px]";

type CompanySelectionFooterProps = {
  selectedIds: number[];
  selectedCompanies: Company[];
  onStartGame: () => void;
};

export default function CompanySelectionFooter({
  selectedIds,
  selectedCompanies,
  onStartGame,
}: CompanySelectionFooterProps) {
  const isSelectionComplete =
    selectedIds.length === MAX_SELECTION &&
    selectedCompanies.every((company) => company.performance !== null);
  return (
    <footer className="mt-6 flex items-center justify-between gap-4 rounded-[14px] border border-[#F5C451] bg-black px-[18px] py-4 max-[560px]:items-stretch max-[560px]:flex-col">
      <p className="m-0 text-[13px] text-white">
        {selectedIds.length === MAX_SELECTION
          ? "10社選択しました。ゲームを開始できます。"
          : `ゲーム開始にはあと${MAX_SELECTION - selectedIds.length}社選択してください。`}
      </p>
      <button
        type="button"
        className={`${focusRingClass} min-w-[150px] cursor-pointer rounded-[9px] border border-[#F5C451] bg-[#F5C451] px-[18px] py-3 font-bold text-black disabled:cursor-not-allowed disabled:opacity-50 max-[560px]:w-full`}
        onClick={onStartGame}
        disabled={!isSelectionComplete}
      >
        選択内容を確認
      </button>
    </footer>
  );
}
