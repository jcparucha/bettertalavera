import { StatisticsData } from '@/types/statistics';
import { SectionHeader } from '../../SectionHeader';
import { AreaChart } from './AreaChart';

export default function MunicipalityGrowth({ data }: { data: StatisticsData }) {
  return (
    <>
      <div className="py-12">
        <SectionHeader
          headerLevel={3}
          data={data}
          descriptionClass="text-gray-700"
        />
      </div>

      {/* TODO Growth % Visualization from Talavera 1903 to 2024 population  */}

      <AreaChart />
    </>
  );
}
