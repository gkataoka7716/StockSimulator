"use client";

import { useRouter } from "next/navigation";
import CompanySearchFilters from "./CompanySearchFilters";
import CompanySelectionFooter from "./CompanySelectionFooter";
import CompanySelectionGrid from "./CompanySelectionGrid";
import CompanySelectionHeader from "./CompanySelectionHeader";
import SelectedCompaniesPanel from "./SelectedCompaniesPanel";
import { MAX_SELECTION } from "./companyData";
import { ALL_SUBINDUSTRIES } from "../companySelectionUtils";
import { useCompanySelection } from "../hooks/useCompanySelection";

export default function CompanySelectionScreen() {
  const router = useRouter();
  const selection = useCompanySelection();

  function startGame(): void {
    const query = new URLSearchParams({
      mode: "manual",
      companies: selection.selectedIds.join(","),
    });
    router.push(`/confirmation?${query.toString()}`);
  }

  function handleIndustryChange(industry: string): void {
    selection.setSelectedIndustry(industry);
    selection.setSelectedSubindustry(ALL_SUBINDUSTRIES);
  }

  return (
    <main className="mx-auto min-h-screen w-[calc(100%-48px)] max-w-[1320px] bg-black pb-[56px] pt-[34px] text-white max-[560px]:w-[calc(100%-32px)] max-[560px]:max-w-[520px] max-[560px]:pt-6">
      <CompanySelectionHeader />

      <CompanySearchFilters
        searchQuery={selection.searchQuery}
        onSearchQueryChange={selection.setSearchQuery}
        selectedIndustry={selection.selectedIndustry}
        onIndustryChange={handleIndustryChange}
        industries={selection.industries}
        selectedSubindustry={selection.selectedSubindustry}
        onSubindustryChange={selection.setSelectedSubindustry}
        subindustries={selection.subindustries}
        minimumPrice={selection.minimumPrice}
        onMinimumPriceChange={selection.setMinimumPrice}
        maximumPrice={selection.maximumPrice}
        onMaximumPriceChange={selection.setMaximumPrice}
        selectedPerformances={selection.selectedPerformances}
        onPerformancesChange={selection.setSelectedPerformances}
        selectionFilter={selection.selectionFilter}
        onSelectionFilterChange={selection.setSelectionFilter}
        sortOrder={selection.sortOrder}
        onSortOrderChange={selection.setSortOrder}
        onClear={selection.clearFilters}
      />

      <SelectedCompaniesPanel
        companies={selection.selectedCompanies}
        selectedCount={selection.selectedIds.length}
        maxSelection={MAX_SELECTION}
        onRemove={selection.toggleCompany}
      />

      <CompanySelectionGrid
        companies={selection.filteredCompanies}
        selectedIds={selection.selectedIds}
        loading={selection.loading}
        error={selection.error}
        invalidPriceRange={selection.invalidPriceRange}
        onToggle={selection.toggleCompany}
      />

      <CompanySelectionFooter
        selectedIds={selection.selectedIds}
        selectedCompanies={selection.selectedCompanies}
        onStartGame={startGame}
      />
    </main>
  );
}
