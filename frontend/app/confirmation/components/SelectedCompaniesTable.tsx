import type { Company } from "../../select/components/companyData";
import PerformanceBadge from "../../components/PerformanceBadge";

type SelectedCompaniesTableProps = {
  companies: Company[];
};

export default function SelectedCompaniesTable({
  companies,
}: SelectedCompaniesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
        <caption className="sr-only">ゲームで使用する選択企業一覧</caption>
        <thead>
          <tr className="border-b border-[#F5C451] bg-black text-[12px] text-[#F5C451]">
            <th scope="col" className="px-4 py-3 font-semibold">
              No.
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              企業名
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              業種
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              サブ業種
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              業績
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              株価
            </th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company, index) => (
            <tr
              key={company.id}
              className="border-b border-white last:border-0"
            >
              <td className="px-4 py-[15px] text-white">
                {String(index + 1).padStart(2, "0")}
              </td>
              <th scope="row" className="px-4 py-[15px] font-semibold">
                {company.name}
              </th>
              <td className="px-4 py-[15px] text-white">{company.industry}</td>
              <td className="px-4 py-[15px] text-white">
                {company.subindustry}
              </td>
              <td className="px-4 py-[15px] font-semibold text-[#F5C451]">
                <PerformanceBadge performance={company.performance} />
              </td>
              <td className="px-4 py-[15px] text-white">
                ¥{company.price.toLocaleString("ja-JP")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
