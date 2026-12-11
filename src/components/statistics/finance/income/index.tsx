import LucideIcon from '@/components/ui/LucideIcon';
import { annualFinancialData, financialYears } from '@/lib/statistics';
import {
  cn,
  convertToPercentage,
  formatMoney,
  formatShortMoney,
} from '@/lib/utils';
import { StatisticsData } from '@/types/statistics';
import { useMemo, useState } from 'react';
import { SectionHeader } from '../../SectionHeader';

interface IncomePct {
  totalExternal: string;
  totalLocal: string;
}

export function FinancialIncome({ data }: { data: StatisticsData }) {
  const [activeYear, setActiveYear] = useState(financialYears[0]);

  const incomeData = {
    total:
      annualFinancialData[activeYear]?.headline.total_operating_income ?? 0,
    totalExternal:
      annualFinancialData[activeYear]?.income_sources.external_total ?? 0,
    totalLocal:
      annualFinancialData[activeYear]?.income_sources.local_total ?? 0,
    breakdown: annualFinancialData[activeYear]?.income_sources.breakdown,
    dependencyARI:
      annualFinancialData[activeYear]?.income_sources.dependency_ari,
  };

  // Percentage calculation
  const incomePct: IncomePct = useMemo(() => {
    return {
      totalExternal: convertToPercentage(
        incomeData.totalExternal / incomeData.total
      ),
      totalLocal: convertToPercentage(incomeData.totalLocal / incomeData.total),
    };
  }, [incomeData.total, incomeData.totalExternal, incomeData.totalLocal]);

  return (
    <>
      <div className="py-12">
        <SectionHeader
          headerLevel={3}
          data={data}
          descriptionClass="text-gray-700"
        />
      </div>

      <div className="responsive-container">
        <div className="space-y-4">
          <div className="flex justify-center">
            {financialYears.map(year => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={cn([
                  'py-2 font-semibold w-36',
                  year === financialYears[0] && 'rounded-l-md',
                  year === financialYears[financialYears.length - 1] &&
                    'rounded-r-md',
                  activeYear === year
                    ? 'text-lg bg-primary-500 text-white shadow-md shadow-primary-900 border-2 border-primary-600'
                    : 'text-sm border border-gray-400 text-gray-700 hover:bg-gray-50 hover:border-gray-500',
                ])}
              >
                <span className="">{year}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="uppercase font-bold text-lg text-center text-gray-800">
                National vs Local
              </h2>
              {incomeData.total && (
                <p className="text-sm text-center text-gray-700">
                  <span className="">{activeYear}</span>
                  &nbsp;Total:&nbsp;
                  <span className="money-text">
                    {formatShortMoney(formatMoney(incomeData.total))}
                  </span>
                </p>
              )}
            </div>

            <div className="w-full space-y-4">
              <div className="w-full h-8 bg-gray-200 rounded-sm flex text-sm">
                <div
                  className="h-8 bg-primary-300 rounded-l-sm p-1.5 text-center text-primary-900"
                  style={{ width: incomePct.totalExternal }}
                >
                  <span className="percentage">{incomePct.totalExternal}</span>
                </div>
                <div
                  className="h-8 bg-success-300 rounded-r-sm p-1.5 text-center text-success-900"
                  style={{ width: incomePct.totalLocal }}
                >
                  <span className="percentage">{incomePct.totalLocal}</span>
                </div>
              </div>

              <ul className="list-disc list-inside text-gray-700">
                <li>
                  National / External (Blue):&nbsp;
                  <span className="money-text">
                    {formatShortMoney(formatMoney(incomeData.totalExternal))}
                  </span>
                  &nbsp;
                  <span className="percentage">
                    ({incomePct.totalExternal})
                  </span>
                  &nbsp;— NTA & National Shares
                </li>
                <li>
                  Collected Locally (Green):&nbsp;
                  <span className="money-text">
                    {formatShortMoney(formatMoney(incomeData.totalLocal))}
                  </span>
                  &nbsp;
                  <span className="percentage">({incomePct.totalLocal})</span>
                  &nbsp;— Taxes, Fees, & Charges
                </li>
              </ul>

              <div className="flex items-center bg-gray-100 p-4 rounded-md text-gray-700">
                <LucideIcon
                  size="sm"
                  icon="Info"
                  className=" text-gray-800 mr-2"
                />
                <div>
                  <span>BLFG ARI Dependency:</span>&nbsp;
                  <span className="percentage">
                    {incomeData?.dependencyARI?.nta_dependency_pct ?? 0}%
                  </span>
                  &nbsp;
                  <span>NTA reliance ●</span>&nbsp;
                  <span className="percentage">
                    {incomeData?.dependencyARI?.local_revenue_dependency_pct ??
                      0}
                    %
                  </span>
                  &nbsp;
                  <span>locally sourced</span>&nbsp;
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
