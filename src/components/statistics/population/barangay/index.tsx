import { SectionHeader } from '@/components/statistics/SectionHeader';
import {
  OtherBarangays,
  TopBarangays,
} from '@/components/statistics/population/barangay/BarangayRankings';
import { PieChart } from '@/components/statistics/population/barangay/PieChart';
import { pieChartData, populationInfo } from '@/lib/statistics';
import type { StatisticsData } from '@/types/statistics';

const { totalPopulation, largestPopulation, topBarangays, otherBarangays } =
  populationInfo;

export default function BarangayPopulation({ data }: { data: StatisticsData }) {
  return (
    <>
      <div className="py-12">
        <SectionHeader
          headerLevel={3}
          data={data}
          descriptionClass="text-gray-700"
        />
      </div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <PieChart data={pieChartData} totalPopulation={totalPopulation} />
        <TopBarangays
          barangays={topBarangays}
          totalPopulation={totalPopulation}
          largestPopulation={largestPopulation}
        />
      </div>
      <OtherBarangays
        barangays={otherBarangays}
        totalPopulation={totalPopulation}
        largestPopulation={largestPopulation}
      />
    </>
  );
}
