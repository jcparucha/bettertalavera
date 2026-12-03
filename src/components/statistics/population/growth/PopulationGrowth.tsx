import { Heading } from '@/components/ui/Heading';
import LucideIcon from '@/components/ui/LucideIcon';
import { municipalityAreaChartData } from '@/lib/statistics';
import { cn, formatPopulation } from '@/lib/utils';

const initialRecord = municipalityAreaChartData[0];
const latestRecord =
  municipalityAreaChartData[municipalityAreaChartData.length - 1];

export function PopulationGrowth() {
  return (
    <div className="mb-12 pt-0 flex flex-col md:flex-row justify-center gap-4">
      <div className="relative flex gap-4 items-center justify-center">
        <Card type="secondary">
          <Heading level={2} className="mb-0">
            {formatPopulation(initialRecord.population)}
          </Heading>
          <p className="font-medium text-gray-600 text-sm md:text-base">
            {initialRecord.label}
          </p>
        </Card>
        <div className="relative">
          <LucideIcon
            size="lg"
            icon="ArrowRight"
            className="text-primary-600"
          />
        </div>
        <Card>
          <Heading level={2} className="mb-0 text-white">
            {formatPopulation(latestRecord.population)}
          </Heading>
          <p className="font-medium text-primary-100 text-sm md:text-base ">
            {latestRecord.label}
          </p>
        </Card>
      </div>
      <Card type="tertiary">
        <Heading level={2} className="mb-0">
          +&nbsp;
          {formatPopulation(latestRecord.population - initialRecord.population)}
        </Heading>
        <p className="font-medium text-success-600 text-sm md:text-base">
          Residents Added
        </p>
      </Card>
    </div>
  );
}

const cardDesign = {
  primary: 'border-primary-400 bg-linear-30 from-primary-500 to-primary-700',
  secondary:
    'border-gray-300 text-gray-800 bg-linear-30 from-white to-primary-50/25',
  tertiary:
    'border-success-200 text-success-700 bg-linear-30 from-success-50/25 to-success-50',
};

function Card({
  children,
  type = 'primary',
}: {
  children: React.ReactNode;
  type?: 'primary' | 'secondary' | 'tertiary';
}) {
  const background = cardDesign[type];

  return (
    <div
      className={cn([
        'rounded-lg border shadow px-4 py-2 w-full md:w-fit md:min-w-44 text-center',
        background,
      ])}
    >
      {children}
    </div>
  );
}
