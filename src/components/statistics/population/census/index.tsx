import { LineChart } from '@/components/statistics/population/census/LineChart';
import { SectionHeader } from '@/components/statistics/SectionHeader';
import { StatisticsData } from '@/types/statistics';

export default function BarangayCensus({ data }: { data: StatisticsData }) {
  return (
    <>
      <div className="py-12">
        <SectionHeader
          headerLevel={3}
          data={data}
          descriptionClass="text-gray-700"
        />
      </div>

      <LineChart />
    </>
  );
}
