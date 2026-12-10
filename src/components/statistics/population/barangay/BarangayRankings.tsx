import { chartColors } from '@/lib/statistics';
import { formatPopulation, formatPopulationShare } from '@/lib/utils';
import { BarangayPopulation } from '@/types/statistics';

const top3Colors = [
  'bg-amber-100 text-amber-800',
  'bg-slate-200 text-slate-700',
  'bg-orange-100 text-orange-800',
];

function BarangayRank({
  barangay,
  index,
  population,
  isTop10 = true,
}: {
  barangay: string;
  index: number;
  isTop10?: boolean;
  population: {
    largest: number;
    current: number;
    total: number;
  };
}) {
  const rank = isTop10 ? index + 1 : index + 11;
  const rankColor = isTop10 && index < 3 ? top3Colors[index] : 'text-gray-600';

  return (
    <li className={'flex gap-2 flex-col md:flex-row'}>
      <div className="text-md flex gap-2 w-full md:max-w-50">
        <span
          aria-label={`Rank ${rank}`}
          className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${rankColor}`}
        >
          #{rank}.
        </span>

        <span className="flex min-w-0 items-center gap-2 text-gray-800">
          {isTop10 && (
            <span
              aria-hidden="true"
              className="size-3 shrink-0 rounded-sm"
              style={{ backgroundColor: chartColors[index] }}
            />
          )}
          <span className="truncate">{barangay}</span>
        </span>
      </div>

      <div className="w-full grid grid-cols-[minmax(0,1fr)_7rem] items-center">
        <span
          role="img"
          aria-label={`${formatPopulationShare(population.current, population.largest)} of the largest barangay's population`}
          className="relative h-3.5 min-w-0 overflow-hidden rounded-full bg-primary-50"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 rounded-full bg-blue-600"
            style={{
              width: `${Math.min((population.current / population.largest) * 100, 100)}%`,
            }}
          />
        </span>
        <span className="w-28 text-sm text-right tabular-nums text-gray-600">
          {formatPopulation(population.current)} (
          {formatPopulationShare(population.current, population.total)})
        </span>
      </div>
    </li>
  );
}

export function TopBarangays({
  barangays,
  totalPopulation,
  largestPopulation,
}: {
  barangays: BarangayPopulation[];
  totalPopulation: number;
  largestPopulation: number;
}) {
  return (
    <div>
      <h4 className="mb-1 text-lg font-semibold text-gray-900">
        Top 10 barangays
      </h4>
      <p className="mb-4 text-sm text-gray-600">
        Population (% of Talavera's total)
      </p>
      <ol className="space-y-2">
        {barangays.map((barangay, index) => (
          <BarangayRank
            key={barangay.ten_digit_code}
            index={index}
            barangay={barangay.barangay}
            population={{
              largest: largestPopulation,
              current: barangay.population_latest,
              total: totalPopulation,
            }}
          />
        ))}
      </ol>
    </div>
  );
}

export function OtherBarangays({
  barangays,
  totalPopulation,
  largestPopulation,
}: {
  barangays: BarangayPopulation[];
  totalPopulation: number;
  largestPopulation: number;
}) {
  const totalOtherPopulation = barangays.reduce(
    (total, barangay) => total + barangay.population_latest,
    0
  );

  return (
    <details className="mt-8 rounded-lg border border-gray-200">
      <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2 px-4 py-3 font-medium text-gray-900">
        <span className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="size-3 shrink-0 rounded-sm bg-secondary-300"
          />
          Other {barangays.length} barangays
        </span>
        <span className="text-sm font-normal tabular-nums text-gray-600">
          {formatPopulation(totalOtherPopulation)} (
          {formatPopulationShare(totalOtherPopulation, totalPopulation)} of
          total)
        </span>
      </summary>
      <ol className="grid gap-x-8 gap-y-3 border-t border-gray-200 px-4 py-4 grid-cols-1 lg:grid-cols-2">
        {barangays.map((barangay, index) => (
          <BarangayRank
            key={barangay.ten_digit_code}
            index={index}
            barangay={barangay.barangay}
            isTop10={false}
            population={{
              largest: largestPopulation,
              current: barangay.population_latest,
              total: totalPopulation,
            }}
          />
        ))}
      </ol>
    </details>
  );
}
