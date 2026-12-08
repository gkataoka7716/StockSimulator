"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  CompanySelectionFilter,
  CompanySortOrder,
} from "../components/CompanySearchFilters";
import type { Company } from "../components/companyData";
import { MAX_SELECTION } from "../components/companyData";
import {
  ALL_INDUSTRIES,
  ALL_SUBINDUSTRIES,
  createInitialCompanies,
  filterAndSortCompanies,
  getIndustries,
  getSubindustries,
  isPriceRangeInvalid,
  mergeCompanyPerformance,
  parsePrice,
} from "../companySelectionUtils";
import {
  createCompaniesPerformance,
  getCompanies,
  type CompanyPerformance,
} from "../../hooks/useStockApi";

function createPerformanceMap(
  performances: CompanyPerformance[],
): Map<number, CompanyPerformance> {
  return new Map(
    performances.map((companyPerformance) => [
      companyPerformance.company_id,
      companyPerformance,
    ]),
  );
}

export function useCompanySelection() {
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
    let isCancelled = false;
    getCompanies()
      .then(async (apiCompanies) => {
        const initialCompanies = createInitialCompanies(apiCompanies);
        if (!isCancelled) {
          setCompanies(initialCompanies);
        }
        const companyIds = apiCompanies.map((company) => company.id);
        const performanceList = await createCompaniesPerformance(companyIds);
        if (isCancelled) {
          return;
        }
        const performanceMap = createPerformanceMap(performanceList);
        setCompanies(mergeCompanyPerformance(initialCompanies, performanceMap));
      })
      .catch((fetchError: unknown) => {
        if (isCancelled) {
          return;
        }
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "企業一覧を取得できませんでした。",
        );
      })
      .finally(() => {
        if (!isCancelled) {
          setLoading(false);
        }
      });
    return () => {
      isCancelled = true;
    };
  }, []);

  const industries = useMemo(() => getIndustries(companies), [companies]);
  const subindustries = useMemo(
    () => getSubindustries(companies, selectedIndustry),
    [companies, selectedIndustry],
  );
  const selectedCompanies = useMemo(
    () => companies.filter((company) => selectedIds.includes(company.id)),
    [companies, selectedIds],
  );
  const minimumPriceNumber = parsePrice(minimumPrice);
  const maximumPriceNumber = parsePrice(maximumPrice);
  const invalidPriceRange = isPriceRangeInvalid(
    minimumPriceNumber,
    maximumPriceNumber,
  );
  const filteredCompanies = useMemo(
    () =>
      filterAndSortCompanies(
        companies,
        searchQuery,
        selectedIndustry,
        selectedSubindustry,
        minimumPriceNumber,
        maximumPriceNumber,
        invalidPriceRange,
        selectedPerformances,
        selectionFilter,
        selectedIds,
        sortOrder,
      ),
    [
      companies,
      invalidPriceRange,
      maximumPriceNumber,
      minimumPriceNumber,
      searchQuery,
      selectedIds,
      selectedIndustry,
      selectedPerformances,
      selectedSubindustry,
      selectionFilter,
      sortOrder,
    ],
  );

  function toggleCompany(companyId: number): void {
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

  function clearFilters(): void {
    setSearchQuery("");
    setSelectedIndustry(ALL_INDUSTRIES);
    setSelectedSubindustry(ALL_SUBINDUSTRIES);
    setMinimumPrice("");
    setMaximumPrice("");
    setSelectedPerformances([]);
    setSelectionFilter("all");
    setSortOrder("default");
  }

  return {
    companies,
    selectedIds,
    selectedCompanies,
    filteredCompanies,
    industries,
    subindustries,
    searchQuery,
    setSearchQuery,
    selectedIndustry,
    setSelectedIndustry,
    selectedSubindustry,
    setSelectedSubindustry,
    minimumPrice,
    setMinimumPrice,
    maximumPrice,
    setMaximumPrice,
    selectedPerformances,
    setSelectedPerformances,
    selectionFilter,
    setSelectionFilter,
    sortOrder,
    setSortOrder,
    loading,
    error,
    invalidPriceRange,
    toggleCompany,
    clearFilters,
  };
}
