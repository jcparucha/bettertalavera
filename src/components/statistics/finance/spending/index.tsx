// import { annualFinancialData } from '@/lib/statistics';
// import { AnnualFinancialData } from '@/types/statistics/finance';

import { StatisticsData } from '@/types/statistics';
import { SectionHeader } from '../../SectionHeader';

// const data: AnnualFinancialData = annualFinancialData;

export function FinancialExpenditure({ data }: { data: StatisticsData }) {
  return (
    <div className="py-12">
      <SectionHeader
        headerLevel={3}
        data={data}
        descriptionClass="text-gray-700"
      />
    </div>
  );
}
