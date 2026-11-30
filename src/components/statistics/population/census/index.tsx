import { StatisticsData } from '@/types/statistics';
import { SectionHeader } from '@/components/statistics/SectionHeader';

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
    </>
  );
}
