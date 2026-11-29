import { StatisticsData, StatisticsSection } from '../../types/statistics';
import { Heading } from '../ui/Heading';
import LucideIcon from '../ui/LucideIcon';
import { Text } from '../ui/Text';

export function SectionHeader({
  data,
  descriptionClass = '',
  headerLevel = 2,
}: {
  data: StatisticsSection | StatisticsData;
  descriptionClass?: string;
  headerLevel?: 2 | 3;
}) {
  return (
    <div className="flex flex-col justify-center items-center">
      <div className="flex px-4 py-2 space-x-2 rounded-full bg-primary-50 text-primary-600">
        <LucideIcon size="sm" icon={data.icon} />
        <p className="font-medium text-sm">{data.iconLabel}</p>
      </div>
      <Heading level={headerLevel} className="mb-0">
        {data.title}
      </Heading>
      <Text className={`text-center ${descriptionClass}`}>
        {data.description}
      </Text>
    </div>
  );
}
