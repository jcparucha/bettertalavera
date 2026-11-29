/**
 * SECTION: BarangayPopulation
 * TODO - ✅ General: Review deprecated `Cell` component, and adjust the width between Barangays and the horizontal line
 *  - ❌ UI Adjustment: Adjust Pie to have better Custom Active Pie Chart
 *    - https://recharts.github.io/en-US/examples/CustomActiveShapePieChart/
 *    - Status: No need
 *  - ✅ UI Adjustment: Adjust to use rounded Pie chard instead
 *    - https://recharts.github.io/en-US/examples/PieChartWithPaddingAngle/
 *
 */

import {
  Pie,
  PieSectorShapeProps,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
  useActiveTooltipDataPoints,
  useIsTooltipActive,
} from 'recharts';
import municipalityPopulationData from '../../../data/statistics/population-data.json';
import type {
  BarangayPopulation,
  MunicipalityPopulationsData,
  StatisticsData,
} from '../../../types/statistics';
import { SectionHeader } from '../SectionHeader';

const populationData =
  municipalityPopulationData as MunicipalityPopulationsData;

const chartColors = [
  '#4f46e5',
  '#60a5fa',
  '#34d399',
  '#fbbf24',
  '#a78bfa',
  '#f472b6',
  '#fb7185',
  '#2dd4bf',
  '#f97316',
  '#94a3b8',
];

const formatPopulation = (population: number) =>
  new Intl.NumberFormat('en-PH').format(population);

const formatShare = (population: number, totalPopulation: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(population / totalPopulation);

const getNameByPopulation = (data: ChartDatum[], population: number): string =>
  data.filter(barangay => barangay.population === population)[0].name;

type ChartDatum = {
  name: string;
  population: number;
  fill: string;
};

function PieShape(props: PieSectorShapeProps) {
  const p = useActiveTooltipDataPoints();
  const isAnyPieActive = useIsTooltipActive();
  const isThisPieActive = isAnyPieActive && props.payload === p?.[0];

  const fillOpacity = isAnyPieActive && !isThisPieActive ? 0.5 : 1;

  return (
    <Sector
      {...props}
      className="outline-none hover:drop-shadow-md hover:drop-shadow-gray-700"
      fill={chartColors[props.index]}
      fillOpacity={fillOpacity}
      style={{ transition: 'fill-opacity 0.3s ease' }}
    />
  );
}

function PieChart({
  data,
  totalPopulation,
}: {
  data: ChartDatum[];
  totalPopulation: number;
}) {
  return (
    <div
      className="h-100 w-full"
      role="img"
      aria-label="Pie chart showing the population of Talavera's ten largest barangays"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart style={{ aspectRatio: 1 }}>
          <Pie
            data={data}
            dataKey="population"
            nameKey="name"
            // innerRadius="2%"
            outerRadius="100%"
            cornerRadius="8%"
            shape={PieShape}
          />
          <Tooltip
            formatter={value => [
              `${formatPopulation(Number(value))} (${formatShare(Number(value), totalPopulation)} of total)`,
              getNameByPopulation(data, Number(value)),
            ]}
            contentStyle={{
              borderRadius: 16,
              boxShadow: '0px 2px 4px #99c2f7',
              border: '2px solid #3385ef',
            }}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}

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
    top: number;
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
          aria-label={`${formatShare(population.current, population.top)} of the largest barangay's population`}
          className="relative h-3.5 min-w-0 overflow-hidden rounded-full bg-primary-50"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 rounded-full bg-blue-600"
            style={{
              width: `${Math.min((population.current / population.top) * 100, 100)}%`,
            }}
          />
        </span>
        <span className="w-28 text-sm text-right tabular-nums text-gray-600">
          {formatPopulation(population.current)} (
          {formatShare(population.current, population.total)})
        </span>
      </div>
    </li>
  );
}

function TopBarangays({
  barangays,
  totalPopulation,
  scalePopulation,
}: {
  barangays: BarangayPopulation[];
  totalPopulation: number;
  scalePopulation: number;
}) {
  console.log(barangays);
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
              top: scalePopulation,
              current: barangay.population_latest,
              total: totalPopulation,
            }}
          />
        ))}
      </ol>
    </div>
  );
}

function OtherBarangays({
  barangays,
  totalPopulation,
  scalePopulation,
}: {
  barangays: BarangayPopulation[];
  totalPopulation: number;
  scalePopulation: number;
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
          {formatShare(totalOtherPopulation, totalPopulation)} of total)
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
              top: scalePopulation,
              current: barangay.population_latest,
              total: totalPopulation,
            }}
          />
        ))}
      </ol>
    </details>
  );
}

// TODO - review code changes and make each component has their own files
export default function BarangayPopulation({ data }: { data: StatisticsData }) {
  const sortedBarangays = populationData.barangays
    .map(barangay => ({
      ...barangay,
      // add `population_latest` property
      // sort `population_history` by YEAR in DESC order
      // get the first `population_history` population (latest) value
      population_latest: [...barangay.population_history].sort(
        (a, b) => b.year - a.year
      )[0].population,
    }))
    .sort(
      (first, second) =>
        second.population_latest - first.population_latest ||
        first.barangay.localeCompare(second.barangay)
    );

  // the top barangay population count
  const scalePopulation = sortedBarangays[0].population_latest;
  const topBarangays = sortedBarangays.slice(0, 10);
  const otherBarangays = sortedBarangays.slice(10);

  const chartData: ChartDatum[] = [
    ...topBarangays.map((barangay, index) => ({
      name: barangay.barangay,
      population: barangay.population_latest,
      fill: chartColors[index],
    })),
  ];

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
        <PieChart
          data={chartData}
          totalPopulation={populationData.total_population}
        />
        <TopBarangays
          barangays={topBarangays}
          totalPopulation={populationData.total_population}
          scalePopulation={scalePopulation}
        />
      </div>
      <OtherBarangays
        barangays={otherBarangays}
        totalPopulation={populationData.total_population}
        scalePopulation={scalePopulation}
      />
    </>
  );
}
