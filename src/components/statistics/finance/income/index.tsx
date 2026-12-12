import LucideIcon from '@/components/ui/LucideIcon';
import { annualFinancialData, financialYears } from '@/lib/statistics';
import { cn } from '@/lib/utils';
import {
  DependencyARI,
  IncomeLabelStructure,
  StatisticsData,
} from '@/types/statistics';
import { useState } from 'react';
import { SectionHeader } from '../../SectionHeader';
import { NatLocComparison } from './NatLocComparison';
import { SourcesBreakdown } from './SourcesBreakdown';

export function FinancialIncome({
  data,
}: {
  data: StatisticsData<IncomeLabelStructure>;
}) {
  const [activeYear, setActiveYear] = useState(financialYears[0]);

  const yearData = annualFinancialData[activeYear];

  const totalIncome = yearData?.headline.total_operating_income ?? 0;

  const totalExternal = yearData?.income_sources.external_total ?? 0;

  const totalLocal = yearData?.income_sources.local_total ?? 0;

  const dependencyARI = yearData?.income_sources.dependency_ari;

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
        <div className="space-y-12">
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
            <NatLocComparison
              activeYear={activeYear}
              totalIncome={totalIncome}
              totalExternal={totalExternal}
              totalLocal={totalLocal}
            />

            {dependencyARI && <ARINote dependencyARI={dependencyARI} />}
          </div>

          {data?.labels && yearData?.income_sources && (
            <SourcesBreakdown
              labels={data.labels}
              incomeSources={yearData.income_sources}
            />
          )}
        </div>
      </div>
    </>
  );
}

function ARINote({ dependencyARI }: { dependencyARI?: DependencyARI }) {
  return (
    <div className="flex items-center bg-gray-100 p-4 rounded-md text-gray-700">
      <LucideIcon size="sm" icon="Info" className=" text-gray-800 mr-2" />
      <div>
        <span>BLFG ARI Dependency:</span>&nbsp;
        <span className="percentage">
          {dependencyARI?.nta_dependency_pct ?? 0}%
        </span>
        &nbsp;
        <span>NTA reliance ●</span>&nbsp;
        <span className="percentage">
          {dependencyARI?.local_revenue_dependency_pct ?? 0}%
        </span>
        &nbsp;
        <span>locally sourced</span>&nbsp;
      </div>
    </div>
  );
}
