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
import populationData from '../../../data/statistics/2024-barangays-population.json';
import { SectionHeader } from '../SectionHeader';
import { StatisticsData } from '../statistics';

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
    maximumFractionDigits: 2,
  }).format(population / totalPopulation);

const getNameByPopulation = (data: ChartDatum[], population: number): string =>
  data.filter(barangay => barangay.population === population)[0].name;

type Barangay = (typeof populationData.barangays)[number];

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

function TopBarangays({
  barangays,
  totalPopulation,
  scalePopulation,
}: {
  barangays: Barangay[];
  totalPopulation: number;
  scalePopulation: number;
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
          <li
            key={barangay.ten_digit_code}
            // TODO adjust spacing between barangay name and horizontal line on md, lg, xl
            className="grid grid-cols-[1.75rem_minmax(0,1.4fr)_minmax(2rem,1fr)_7rem] items-center gap-3 text-sm"
          >
            <span
              aria-label={`Rank ${index + 1}`}
              className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                index === 0
                  ? 'bg-amber-100 text-amber-800'
                  : index === 1
                    ? 'bg-slate-200 text-slate-700'
                    : index === 2
                      ? 'bg-orange-100 text-orange-800'
                      : 'text-gray-500'
              }`}
            >
              #{index + 1}.
            </span>
            <span className="flex min-w-0 items-center gap-2 text-gray-800">
              <span
                aria-hidden="true"
                className="size-3 shrink-0 rounded-sm"
                style={{ backgroundColor: chartColors[index] }}
              />
              <span className="truncate">{barangay.barangay}</span>
            </span>
            {/* TODO - create reusable component for TopBarangays and OtherBarangays */}
            <span
              role="img"
              aria-label={`${formatShare(barangay.population_2024, scalePopulation)} of the largest barangay's population`}
              className="relative h-2 min-w-0 overflow-hidden rounded-full bg-gray-200"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 rounded-full bg-blue-600"
                style={{
                  width: `${Math.min((barangay.population_2024 / scalePopulation) * 100, 100)}%`,
                }}
              />
            </span>
            <span className="w-28 text-right tabular-nums text-gray-600">
              {formatPopulation(barangay.population_2024)} (
              {formatShare(barangay.population_2024, totalPopulation)})
            </span>
          </li>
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
  barangays: Barangay[];
  totalPopulation: number;
  scalePopulation: number;
}) {
  const totalOtherPopulation = barangays.reduce(
    (total, barangay) => total + barangay.population_2024,
    0
  );

  return (
    <details className="mt-8 rounded-lg border border-gray-200">
      <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2 px-4 py-3 font-medium text-gray-900">
        <span className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="size-3 shrink-0 rounded-sm bg-gray-300"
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
          <li
            key={barangay.ten_digit_code}
            className="grid grid-cols-[1.75rem_minmax(0,1fr)_minmax(1.25rem,0.8fr)_7rem] items-center gap-2 text-sm"
          >
            <span
              aria-label={`Rank ${index + 11}`}
              className="flex size-7 shrink-0 items-center justify-center text-xs font-medium text-gray-500"
            >
              #{index + 11}.
            </span>
            <span className="min-w-0 truncate text-gray-800">
              {barangay.barangay}
            </span>
            <span
              role="img"
              aria-label={`${formatShare(barangay.population_2024, scalePopulation)} of the largest barangay's population`}
              className="relative h-2 min-w-0 overflow-hidden rounded-full bg-gray-200"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 rounded-full bg-blue-600"
                style={{
                  width: `${Math.min((barangay.population_2024 / scalePopulation) * 100, 100)}%`,
                }}
              />
            </span>
            <span className="w-28 text-right tabular-nums text-gray-600">
              {formatPopulation(barangay.population_2024)} (
              {formatShare(barangay.population_2024, totalPopulation)})
            </span>
          </li>
        ))}
      </ol>
    </details>
  );
}

// TODO - review code changes and make each component has their own files
export default function BarangayPopulation({ data }: { data: StatisticsData }) {
  const sortedBarangays = [...populationData.barangays].sort(
    (first, second) =>
      second.population_2024 - first.population_2024 ||
      first.barangay.localeCompare(second.barangay)
  );
  const scalePopulation = sortedBarangays[0].population_2024;
  const topBarangays = sortedBarangays.slice(0, 10);
  const otherBarangays = sortedBarangays.slice(10);

  const chartData: ChartDatum[] = [
    ...topBarangays.map((barangay, index) => ({
      name: barangay.barangay,
      population: barangay.population_2024,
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
