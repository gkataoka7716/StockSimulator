"use client";

import { useState } from "react";

export type CompanySortOrder =
  | "default"
  | "price-desc"
  | "price-asc"
  | "performance-desc"
  | "name-asc";
export type CompanySelectionFilter = "all" | "unselected" | "selected";

type CompanySearchFiltersProps = {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  selectedIndustry: string;
  onIndustryChange: (industry: string) => void;
  industries: string[];
  selectedSubindustry: string;
  onSubindustryChange: (subindustry: string) => void;
  subindustries: string[];
  minimumPrice: string;
  onMinimumPriceChange: (price: string) => void;
  maximumPrice: string;
  onMaximumPriceChange: (price: string) => void;
  selectedPerformances: number[];
  onPerformancesChange: (performances: number[]) => void;
  selectionFilter: CompanySelectionFilter;
  onSelectionFilterChange: (filter: CompanySelectionFilter) => void;
  sortOrder: CompanySortOrder;
  onSortOrderChange: (order: CompanySortOrder) => void;
  onClear: () => void;
};

const ALL_INDUSTRIES = "すべての業種";
const ALL_SUBINDUSTRIES = "すべてのサブ業種";
const PERFORMANCE_OPTIONS = [
  { value: 1, symbol: "↑↑", label: "絶好調" },
  { value: 2, symbol: "↑", label: "好調" },
  { value: 3, symbol: "→", label: "普通・やや不調" },
  { value: 4, symbol: "↓", label: "不調" },
];
const focusRingClass =
  "focus-visible:[outline:3px_solid_#F5C451] focus-visible:outline-offset-[3px]";
const fieldClass =
  "min-h-[42px] w-full rounded-[9px] border border-[#F5C451] bg-black px-3 text-white [font:inherit] focus-visible:[outline:3px_solid_#F5C451]";

export default function CompanySearchFilters({
  searchQuery,
  onSearchQueryChange,
  selectedIndustry,
  onIndustryChange,
  industries,
  selectedSubindustry,
  onSubindustryChange,
  subindustries,
  minimumPrice,
  onMinimumPriceChange,
  maximumPrice,
  onMaximumPriceChange,
  selectedPerformances,
  onPerformancesChange,
  selectionFilter,
  onSelectionFilterChange,
  sortOrder,
  onSortOrderChange,
  onClear,
}: CompanySearchFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  function togglePerformance(performance: number) {
    const nextPerformances = selectedPerformances.includes(performance)
      ? selectedPerformances.filter((value) => value !== performance)
      : [...selectedPerformances, performance];
    onPerformancesChange(nextPerformances);
  }

  return (
    <section className="mb-[18px]" aria-label="銘柄の検索と絞り込み">
      <label className="block">
        <span className="sr-only">会社名で検索</span>
        <input
          type="search"
          placeholder="会社名で検索"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          className={`${fieldClass} min-h-[46px]`}
        />
      </label>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className={`${focusRingClass} inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[9px] border border-[#F5C451] px-4 text-[13px] font-bold text-white`}
          aria-expanded={isExpanded}
          aria-controls="company-filter-options"
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          絞り込み
          <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
        </button>
        {isExpanded && (
          <button
            type="button"
            className={`${focusRingClass} min-h-[42px] cursor-pointer rounded-[9px] border border-white px-4 text-[12px] text-white`}
            onClick={onClear}
          >
            条件をクリア
          </button>
        )}
      </div>

      {isExpanded && (
        <div
          id="company-filter-options"
          className="mt-3 grid grid-cols-2 gap-4 rounded-[12px] border border-white p-4 max-[560px]:grid-cols-1"
        >
          <label className="grid gap-2 text-[12px] text-white">
            業種
            <select
              value={selectedIndustry}
              onChange={(event) => onIndustryChange(event.target.value)}
              className={fieldClass}
            >
              <option>{ALL_INDUSTRIES}</option>
              {industries.map((industry) => (
                <option key={industry}>{industry}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-[12px] text-white">
            サブ業種
            <select
              value={selectedSubindustry}
              onChange={(event) => onSubindustryChange(event.target.value)}
              className={fieldClass}
            >
              <option>{ALL_SUBINDUSTRIES}</option>
              {subindustries.map((subindustry) => (
                <option key={subindustry}>{subindustry}</option>
              ))}
            </select>
          </label>

          <fieldset className="m-0 min-w-0 border-0 p-0">
            <legend className="mb-2 text-[12px] text-white">株価</legend>
            <div className="flex items-center gap-2">
              <label className="min-w-0 flex-1">
                <span className="sr-only">最低株価</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="最低価格"
                  value={minimumPrice}
                  onChange={(event) =>
                    onMinimumPriceChange(event.target.value)
                  }
                  className={fieldClass}
                />
              </label>
              <span aria-hidden="true">〜</span>
              <label className="min-w-0 flex-1">
                <span className="sr-only">最高株価</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="最高価格"
                  value={maximumPrice}
                  onChange={(event) =>
                    onMaximumPriceChange(event.target.value)
                  }
                  className={fieldClass}
                />
              </label>
              <span>円</span>
            </div>
          </fieldset>

          <fieldset className="m-0 min-w-0 border-0 p-0">
            <legend className="mb-2 text-[12px] text-white">業績</legend>
            <div className="flex min-h-[42px] flex-wrap items-center gap-x-4 gap-y-2">
              {PERFORMANCE_OPTIONS.map(({ value, symbol, label }) => (
                <label key={value} className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedPerformances.includes(value)}
                    onChange={() => togglePerformance(value)}
                    className="accent-[#F5C451]"
                  />
                  <span>
                    {symbol}「{label}」
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="grid gap-2 text-[12px] text-white">
            選択状態
            <select
              value={selectionFilter}
              onChange={(event) => {
                const value = event.target.value;
                if (
                  value === "all" ||
                  value === "unselected" ||
                  value === "selected"
                ) {
                  onSelectionFilterChange(value);
                }
              }}
              className={fieldClass}
            >
              <option value="all">すべて</option>
              <option value="unselected">未選択</option>
              <option value="selected">選択済み</option>
            </select>
          </label>

          <label className="grid gap-2 text-[12px] text-white">
            並び替え
            <select
              value={sortOrder}
              onChange={(event) => {
                const value = event.target.value;
                if (
                  value === "default" ||
                  value === "price-desc" ||
                  value === "price-asc" ||
                  value === "performance-desc" ||
                  value === "name-asc"
                ) {
                  onSortOrderChange(value);
                }
              }}
              className={fieldClass}
            >
              <option value="default">標準</option>
              <option value="price-desc">株価が高い順</option>
              <option value="price-asc">株価が安い順</option>
              <option value="performance-desc">業績が良い順</option>
              <option value="name-asc">会社名順</option>
            </select>
          </label>
        </div>
      )}
    </section>
  );
}
