import { municipalityAreaChartData } from '@/lib/statistics';
import { formatPopulation } from '@/lib/utils';
import {
  Area,
  CartesianGrid,
  AreaChart as RechartsAreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const yAxisTicks = [
  1000, 10000, 20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000, 100000,
  110000, 120000, 130000, 140000, 150000,
];

export function AreaChart() {
  return (
    <div
      className="h-100 w-full"
      role="img"
      aria-label="Line chart showing census populations of Talavera's ten largest barangays"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsAreaChart
          data={municipalityAreaChartData}
          margin={{ top: 16, right: 16, bottom: 8, left: 0 }}
          responsive
        >
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3385ef" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3385ef" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis
            domain={[1000, 150000]}
            ticks={yAxisTicks}
            tickFormatter={value => `${value / 1000}k`}
            width={40}
          />
          <Tooltip
            labelFormatter={label => `YEAR ${label}`}
            formatter={value => formatPopulation(Number(value))}
            contentStyle={{
              borderRadius: 16,
              boxShadow: '0px 2px 4px #99c2f7',
              border: '2px solid #3385ef',
            }}
            labelStyle={{
              fontWeight: 600,
              textAlign: 'center',
              paddingBottom: 8,
              borderBottom: '1px solid #ced4da',
              color: '#0052bc',
            }}
          />
          <Area
            type="monotone"
            dataKey="population"
            stroke="#0052bc"
            activeDot={{ stroke: '#0052bc' }}
            fillOpacity={1}
            fill="url(#colorUv)"
            strokeWidth={2}
            animationBegin={200}
            animationDuration={1300}
          />
        </RechartsAreaChart>
      </ResponsiveContainer>
    </div>
  );
}
