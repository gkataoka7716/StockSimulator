import type { Company } from "../../select/components/companyData";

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
          <tr className="border-b border-[#e3e8f0] bg-[#f7f9fc] text-[12px] text-[#647087]">
            <th scope="col" className="px-4 py-3 font-semibold">
              No.
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              企業名
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              銘柄コード
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              業種
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">
              株価
            </th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company, index) => (
            <tr
              key={company.id}
              className="border-b border-[#edf0f5] last:border-0"
            >
              <td className="px-4 py-[15px] text-[#788398]">
                {String(index + 1).padStart(2, "0")}
              </td>
              <th scope="row" className="px-4 py-[15px] font-semibold">
                {company.name}
              </th>
              <td className="px-4 py-[15px] text-[#647087]">
                {company.ticker}
              </td>
              <td className="px-4 py-[15px] text-[#647087]">
                {company.industry}
              </td>
              <td className="px-4 py-[15px] text-right font-medium tabular-nums">
                ¥{company.price.toLocaleString("ja-JP")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
