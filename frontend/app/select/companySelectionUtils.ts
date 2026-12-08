import type { ApiCompany } from "../hooks/useStockApi";
import type {
  CompanySelectionFilter,
  CompanySortOrder,
} from "./components/CompanySearchFilters";
import type { Company } from "./components/companyData";

export const ALL_INDUSTRIES = "すべての業種";
export const ALL_SUBINDUSTRIES = "すべてのサブ業種";

export const PERFORMANCE_SYMBOLS: Record<number, string> = {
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

export function createInitialCompanies(apiCompanies: ApiCompany[]): Company[] {
  return apiCompanies.map((company) => ({
    id: company.id,
    ticker: `SEC-${String(company.id).padStart(3, "0")}`,
    name: company.name,
    price: 0,
    industry: company.industry,
    subindustry: company.subindustry,
    trend: "未生成",
    performance: null,
  }));
}

export function mergeCompanyPerformance(
  initialCompanies: Company[],
  performanceByCompanyId: Map<
    number,
    { performance: number; stock_price: number }
  >,
): Company[] {
  return initialCompanies.map((company) => {
    const companyPerformance = performanceByCompanyId.get(company.id);
    if (companyPerformance === undefined) {
      return company;
    }
    return {
      ...company,
      price: companyPerformance.stock_price,
      trend: PERFORMANCE_SYMBOLS[companyPerformance.performance] ?? "不明",
      performance: companyPerformance.performance,
    };
  });
}

export function getIndustries(companies: Company[]): string[] {
  return Array.from(new Set(companies.map((company) => company.industry)));
}

export function getSubindustries(
  companies: Company[],
  selectedIndustry: string,
): string[] {
  return Array.from(
    new Set(
      companies
        .filter(
          (company) =>
            selectedIndustry === ALL_INDUSTRIES ||
            company.industry === selectedIndustry,
        )
        .map((company) => company.subindustry),
    ),
  );
}

export function parsePrice(value: string): number | null {
  return value === "" ? null : Number(value);
}

export function isPriceRangeInvalid(
  minimumPrice: number | null,
  maximumPrice: number | null,
): boolean {
  return (
    (minimumPrice !== null && !Number.isFinite(minimumPrice)) ||
    (maximumPrice !== null && !Number.isFinite(maximumPrice)) ||
    (minimumPrice !== null &&
      maximumPrice !== null &&
      minimumPrice > maximumPrice)
  );
}

function matchesCompanyFilters(
  company: Company,
  filters: {
    query: string;
    selectedIndustry: string;
    selectedSubindustry: string;
    minimumPrice: number | null;
    maximumPrice: number | null;
    invalidPriceRange: boolean;
    selectedPerformances: number[];
    selectionFilter: CompanySelectionFilter;
    selectedIds: number[];
  },
): boolean {
  const matchesIndustry =
    filters.selectedIndustry === ALL_INDUSTRIES ||
    company.industry === filters.selectedIndustry;
  const matchesSubindustry =
    filters.selectedSubindustry === ALL_SUBINDUSTRIES ||
    company.subindustry === filters.selectedSubindustry;
  const matchesQuery =
    filters.query.length === 0 ||
    company.name.toLocaleLowerCase().includes(filters.query);
  const matchesPrice =
    !filters.invalidPriceRange &&
    (filters.minimumPrice === null || company.price >= filters.minimumPrice) &&
    (filters.maximumPrice === null || company.price <= filters.maximumPrice);
  const matchesPerformance =
    filters.selectedPerformances.length === 0 ||
    (company.performance !== null &&
      filters.selectedPerformances.includes(company.performance));
  const matchesSelection =
    filters.selectionFilter === "all" ||
    (filters.selectionFilter === "selected" &&
      filters.selectedIds.includes(company.id)) ||
    (filters.selectionFilter === "unselected" &&
      !filters.selectedIds.includes(company.id));

  return (
    matchesIndustry &&
    matchesSubindustry &&
    matchesQuery &&
    matchesPrice &&
    matchesPerformance &&
    matchesSelection
  );
}

function sortCompanies(
  companies: Company[],
  sortOrder: CompanySortOrder,
): void {
  switch (sortOrder) {
    case "price-desc":
      companies.sort((first, second) => second.price - first.price);
      break;
    case "price-asc":
      companies.sort((first, second) => first.price - second.price);
      break;
    case "performance-desc":
      companies.sort(
        (first, second) =>
          (PERFORMANCE_SORT_ORDER[first.performance ?? 0] ?? Infinity) -
          (PERFORMANCE_SORT_ORDER[second.performance ?? 0] ?? Infinity),
      );
      break;
    case "name-asc":
      companies.sort((first, second) =>
        first.name.localeCompare(second.name, "ja-JP"),
      );
      break;
  }
}

export function filterAndSortCompanies(
  companies: Company[],
  searchQuery: string,
  selectedIndustry: string,
  selectedSubindustry: string,
  minimumPrice: number | null,
  maximumPrice: number | null,
  invalidPriceRange: boolean,
  selectedPerformances: number[],
  selectionFilter: CompanySelectionFilter,
  selectedIds: number[],
  sortOrder: CompanySortOrder,
): Company[] {
  const query = searchQuery.trim().toLocaleLowerCase();
  const matchingCompanies = companies.filter((company) =>
    matchesCompanyFilters(company, {
      query,
      selectedIndustry,
      selectedSubindustry,
      minimumPrice,
      maximumPrice,
      invalidPriceRange,
      selectedPerformances,
      selectionFilter,
      selectedIds,
    }),
  );
  sortCompanies(matchingCompanies, sortOrder);
  return matchingCompanies;
}
