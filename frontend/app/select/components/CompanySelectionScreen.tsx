"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import CompanyCard from "./CompanyCard";
import CompanySearchFilters from "./CompanySearchFilters";
import { companies, MAX_SELECTION } from "./companyData";
import SelectedCompaniesPanel from "./SelectedCompaniesPanel";

const focusRingClass =
  "focus-visible:[outline:3px_solid_#F5C451] focus-visible:outline-offset-[3px]";

export default function CompanySelectionScreen() {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("すべての業種");

  const selectedCompanies = useMemo(
    () => companies.filter((company) => selectedIds.includes(company.id)),
    [selectedIds],
  );
  const filteredCompanies = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();

    return companies.filter((company) => {
      const matchesIndustry =
        selectedIndustry === "すべての業種" ||
        company.industry === selectedIndustry;
      const matchesQuery =
        query.length === 0 ||
        [company.name, company.ticker, company.industry].some((value) =>
          value.toLocaleLowerCase().includes(query),
        );

      return matchesIndustry && matchesQuery;
    });
  }, [searchQuery, selectedIndustry]);

  function toggleCompany(companyId: string) {
    setSelectedIds((currentIds) => {
      if (currentIds.includes(companyId)) {
        return currentIds.filter((id) => id !== companyId);
      }

      if (currentIds.length >= MAX_SELECTION) {
        return currentIds;
      }

      return [...currentIds, companyId];
    });
  }

  function startGame() {
    const query = new URLSearchParams({
      mode: "manual",
      companies: selectedIds.join(","),
    });

    router.push(`/confirmation?${query.toString()}`);
  }

  return (
    <main className="mx-auto min-h-screen w-[calc(100%-48px)] max-w-[1320px] bg-black pb-[56px] pt-[34px] text-white max-[560px]:w-[calc(100%-32px)] max-[560px]:max-w-[520px] max-[560px]:pt-6">
      <header className="mb-[25px]">
        <Link
          className={`${focusRingClass} mb-[25px] inline-block text-[13px] text-white no-underline hover:text-[#F5C451]`}
          href="/home"
        >
          ← ホームに戻る
        </Link>
        <p className="mb-[7px] mt-0 text-[11px] font-bold tracking-[0.13em] text-[#F5C451]">
          S&amp;P 10 CHALLENGE
        </p>
        <h1 className="m-0 text-[clamp(28px,4vw,38px)] tracking-[-0.04em]">
          銘柄を選択
        </h1>
        <p className="mb-0 mt-[9px] text-[14px] text-white">
          投資したい企業を10社選んでください。
        </p>
      </header>

      <CompanySearchFilters
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        selectedIndustry={selectedIndustry}
        onIndustryChange={setSelectedIndustry}
      />

      <SelectedCompaniesPanel
        companies={selectedCompanies}
        selectedCount={selectedIds.length}
        maxSelection={MAX_SELECTION}
        onRemove={toggleCompany}
      />

      <section className="min-w-0" aria-label="企業一覧">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="m-0 text-[16px]">企業一覧</h2>
          <span className="text-[12px] text-white">
            {filteredCompanies.length} 社
          </span>
        </div>
        {filteredCompanies.length > 0 ? (
          <ul className="mb-0 ml-0 grid list-none grid-cols-[repeat(5,minmax(0,1fr))] gap-3 p-0 max-[1050px]:grid-cols-[repeat(4,minmax(0,1fr))] max-[760px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[560px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[560px]:gap-[9px]">
            {filteredCompanies.map((company) => {
              const isSelected = selectedIds.includes(company.id);
              const isSelectionFull =
                selectedIds.length >= MAX_SELECTION && !isSelected;

              return (
                <li key={company.id}>
                  <CompanyCard
                    company={company}
                    isSelected={isSelected}
                    isDisabled={isSelectionFull}
                    onToggle={toggleCompany}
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

      <footer className="mt-6 flex items-center justify-between gap-4 rounded-[14px] border border-[#F5C451] bg-black px-[18px] py-4 max-[560px]:items-stretch max-[560px]:flex-col">
        <p className="m-0 text-[13px] text-white">
          {selectedIds.length === MAX_SELECTION
            ? "10社選択しました。ゲームを開始できます。"
            : `ゲーム開始にはあと${MAX_SELECTION - selectedIds.length}社選択してください。`}
        </p>
        <button
          type="button"
          className={`${focusRingClass} min-w-[150px] cursor-pointer rounded-[9px] border border-[#F5C451] bg-[#F5C451] px-[18px] py-3 font-bold text-black disabled:cursor-not-allowed disabled:opacity-50 max-[560px]:w-full`}
          onClick={startGame}
          disabled={selectedIds.length !== MAX_SELECTION}
        >
          選択内容を確認
        </button>
      </footer>
    </main>
  );
}
