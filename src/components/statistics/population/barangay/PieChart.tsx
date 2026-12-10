import { chartColors } from '@/lib/statistics';
import { formatPopulation, formatPopulationShare } from '@/lib/utils';
import { PieChartData } from '@/types/statistics';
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

export function PieChart({
  data,
  totalPopulation,
}: {
  data: PieChartData[];
  totalPopulation: number;
}) {
  const getNameByPopulation = (
    data: PieChartData[],
    population: number
  ): string =>
    data.filter(barangay => barangay.population === population)[0].name;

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
              `${formatPopulation(Number(value))} (${formatPopulationShare(Number(value), totalPopulation)} of total)`,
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
