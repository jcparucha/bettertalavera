import { Card, CardContent } from '@bettergov/kapwa/card';
import { useTranslation } from '@/hooks/useTranslation';
import { IconName } from '@/types/icons';
import LucideIcon from '@/components/ui/LucideIcon';
import { Text } from '@/components/ui/Text';

export type StateBasicKey =
  'population' | 'barangays' | 'classification' | 'landArea';

export interface StatBasicItem {
  label: string;
  value: string | number;
  description: string;
  unit?: string;
}

export default function BasicStatistics() {
  const { t } = useTranslation();

  const basicInfo = t('statistics.basic', { returnObjects: true }) as Record<
    StateBasicKey,
    StatBasicItem
  >;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard value={basicInfo.population} icon="Users" />
      <StatCard value={basicInfo.barangays} icon="MapPinned" />
      <StatCard value={basicInfo.classification} icon="Landmark" />
      <StatCard value={basicInfo.landArea} icon="Ruler" />
    </div>
  );
}

function StatCard({
  value: { label, description, value, unit },
  icon,
}: {
  value: StatBasicItem;
  icon: IconName;
}) {
  return (
    <Card className="rounded-none border-0 border-t-4 border-primary-400 bg-gray-50">
      <CardContent className="h-full p-6 flex gap-4">
        <div className="text-primary-600 p-2 my-auto">
          <LucideIcon size="lg" icon={icon} />
        </div>
        <div className="">
          <h3 className="text-2xl lg:text-xl font-semibold text-primary-600 self-center">
            {typeof value === 'number'
              ? Intl.NumberFormat('en-PH').format(value)
              : value}
            &nbsp;
            {unit || ''}
          </h3>
          <h5 className="text-md text-gray-900 font-bold sm:max-w-full">
            {label}
          </h5>
          <Text size="sm" className="text-gray-700 italic sm:max-w-full">
            {description}
          </Text>
        </div>
      </CardContent>
    </Card>
  );
}
