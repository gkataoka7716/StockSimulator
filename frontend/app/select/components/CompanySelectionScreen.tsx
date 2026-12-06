"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import CompanyCard from "./CompanyCard";
import CompanySearchFilters, {
  type CompanySelectionFilter,
  type CompanySortOrder,
} from "./CompanySearchFilters";
import { MAX_SELECTION, type Company } from "./companyData";
import SelectedCompaniesPanel from "./SelectedCompaniesPanel";
import {
  createCompaniesPerformance,
  getCompanies,
} from "../../hooks/useStockApi";

const focusRingClass =
  "focus-visible:[outline:3px_solid_#F5C451] focus-visible:outline-offset-[3px]";
const PERFORMANCE_SYMBOLS: Record<number, string> = {
  1: "↑↑",
  2: "↑",
  3: "→",
  4: "↓",
  5: "↓↓",
};
const PERFORMANCE_SORT_ORDER: Record<number, number> = {
  5: 1,
  1: 2,
  2: 3,
  3: 4,
  4: 5,
};
const ALL_INDUSTRIES = "すべての業種";
const ALL_SUBINDUSTRIES = "すべてのサブ業種";

export default function CompanySelectionScreen() {
  const router = useRouter();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState(ALL_INDUSTRIES);
  const [selectedSubindustry, setSelectedSubindustry] =
    useState(ALL_SUBINDUSTRIES);
  const [minimumPrice, setMinimumPrice] = useState("");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [selectedPerformances, setSelectedPerformances] = useState<number[]>(
    [],
  );
  const [selectionFilter, setSelectionFilter] =
    useState<CompanySelectionFilter>("all");
  const [sortOrder, setSortOrder] = useState<CompanySortOrder>("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCompanies()
      .then(async (apiCompanies) => {
        const initialCompanies = apiCompanies.map((company) => ({
          id: company.id,
          ticker: `SEC-${String(company.id).padStart(3, "0")}`,
          name: company.name,
          price: 0,
          industry: company.industry,
          subindustry: company.subindustry,
          trend: "未生成",
          news: "",
          performance: null,
        }));
        setCompanies(initialCompanies);

        const companyIds = apiCompanies.map((company) => company.id);
        const companyPerformanceList =
          await createCompaniesPerformance(companyIds);
        const performanceByCompanyId = new Map(
          companyPerformanceList.map((companyPerformance) => [
            companyPerformance.company_id,
            companyPerformance,
          ]),
        );
        setCompanies(
          initialCompanies.map((company) => {
            const companyPerformance = performanceByCompanyId.get(company.id);
            if (companyPerformance === undefined) {
              return company;
            }
            return {
              ...company,
              price: companyPerformance.stock_price,
              trend:
                PERFORMANCE_SYMBOLS[companyPerformance.performance] ?? "不明",
              news: "",
              performance: companyPerformance.performance,
            };
          }),
        );
      })
      .catch((fetchError: unknown) =>
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "企業一覧を取得できませんでした。",
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  const industries = useMemo(
    () => Array.from(new Set(companies.map((company) => company.industry))),
    [companies],
  );
  const subindustries = useMemo(
    () =>
      Array.from(
        new Set(
          companies
            .filter(
              (company) =>
                selectedIndustry === ALL_INDUSTRIES ||
                company.industry === selectedIndustry,
            )
            .map((company) => company.subindustry),
        ),
      ),
    [companies, selectedIndustry],
  );

  const selectedCompanies = useMemo(
    () => companies.filter((company) => selectedIds.includes(company.id)),
    [companies, selectedIds],
  );
  const minPrice = minimumPrice === "" ? null : Number(minimumPrice);
  const maxPrice = maximumPrice === "" ? null : Number(maximumPrice);
  const invalidPriceRange =
    (minPrice !== null && !Number.isFinite(minPrice)) ||
    (maxPrice !== null && !Number.isFinite(maxPrice)) ||
    (minPrice !== null && maxPrice !== null && minPrice > maxPrice);
  const filteredCompanies = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();

    const matchingCompanies = companies.filter((company) => {
      const matchesIndustry =
        selectedIndustry === ALL_INDUSTRIES ||
        company.industry === selectedIndustry;
      const matchesSubindustry =
        selectedSubindustry === ALL_SUBINDUSTRIES ||
        company.subindustry === selectedSubindustry;
      const matchesQuery =
        query.length === 0 ||
        company.name.toLocaleLowerCase().includes(query);
      const matchesPrice =
        !invalidPriceRange &&
        (minPrice === null || company.price >= minPrice) &&
        (maxPrice === null || company.price <= maxPrice);
      const matchesPerformance =
        selectedPerformances.length === 0 ||
        (company.performance !== null &&
          selectedPerformances.includes(company.performance));
      const matchesSelection =
        selectionFilter === "all" ||
        (selectionFilter === "selected" &&
          selectedIds.includes(company.id)) ||
        (selectionFilter === "unselected" &&
          !selectedIds.includes(company.id));

      return (
        matchesIndustry &&
        matchesSubindustry &&
        matchesQuery &&
        matchesPrice &&
        matchesPerformance &&
        matchesSelection
      );
    });
    switch (sortOrder) {
      case "price-desc":
        matchingCompanies.sort((first, second) => second.price - first.price);
        break;
      case "price-asc":
        matchingCompanies.sort((first, second) => first.price - second.price);
        break;
      case "performance-desc":
        matchingCompanies.sort(
          (first, second) =>
            (PERFORMANCE_SORT_ORDER[first.performance ?? 0] ?? Infinity) -
            (PERFORMANCE_SORT_ORDER[second.performance ?? 0] ?? Infinity),
        );
        break;
      case "name-asc":
        matchingCompanies.sort((first, second) =>
          first.name.localeCompare(second.name, "ja-JP"),
        );
        break;
    }
    return matchingCompanies;
  }, [
    companies,
    invalidPriceRange,
    maxPrice,
    minPrice,
    searchQuery,
    selectedIds,
    selectedIndustry,
    selectedPerformances,
    selectedSubindustry,
    selectionFilter,
    sortOrder,
  ]);

  function toggleCompany(companyId: number) {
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
        onIndustryChange={(industry) => {
          setSelectedIndustry(industry);
          setSelectedSubindustry(ALL_SUBINDUSTRIES);
        }}
        industries={industries}
        selectedSubindustry={selectedSubindustry}
        onSubindustryChange={setSelectedSubindustry}
        subindustries={subindustries}
        minimumPrice={minimumPrice}
        onMinimumPriceChange={setMinimumPrice}
        maximumPrice={maximumPrice}
        onMaximumPriceChange={setMaximumPrice}
        selectedPerformances={selectedPerformances}
        onPerformancesChange={setSelectedPerformances}
        selectionFilter={selectionFilter}
        onSelectionFilterChange={setSelectionFilter}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        onClear={() => {
          setSearchQuery("");
          setSelectedIndustry(ALL_INDUSTRIES);
          setSelectedSubindustry(ALL_SUBINDUSTRIES);
          setMinimumPrice("");
          setMaximumPrice("");
          setSelectedPerformances([]);
          setSelectionFilter("all");
          setSortOrder("default");
        }}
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
            検索結果：{filteredCompanies.length} 社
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
        ) : filteredCompanies.length > 0 ? (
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
          disabled={
            selectedIds.length !== MAX_SELECTION ||
            selectedCompanies.some((company) => company.performance === null)
          }
        >
          選択内容を確認
        </button>
      </footer>
    </main>
  );
}
