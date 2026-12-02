import {
  barangayCensusYears,
  barangayData,
  barangayLineChartData,
  chartColors,
} from '@/lib/statistics';
import { formatPopulation } from '@/lib/utils';
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export function LineChart() {
  return (
    <div className="grid w-full grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_12rem]">
      <div
        className="h-100 w-full"
        role="img"
        aria-label="Line chart showing census populations of Talavera's ten largest barangays"
      >
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart
            data={barangayLineChartData}
            margin={{ top: 16, right: 16, bottom: 8, left: 0 }}
            responsive
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" ticks={barangayCensusYears} />
            <YAxis
              domain={[1000, 10000]}
              ticks={[
                1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000,
              ]}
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
            {/* <Legend layout="horizontal" position="bottom" offset={16} /> */}
            {barangayData.topBarangays.map((barangay, index) => (
              <Line
                key={barangay.barangay}
                type="monotone"
                dataKey={barangay.barangay}
                name={barangay.barangay}
                stroke={chartColors[index]}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
      <ul
        className="grid grid-cols-2 gap-x-3 gap-y-2 mx-auto text-sm md:grid-cols-1 md:gap-2"
        aria-label="Legend for the ten largest barangays"
      >
        {barangayData.topBarangays.map((barangay, index) => (
          <li key={barangay.barangay} className="flex items-center gap-2">
            <span
              className="h-1 w-5 rounded-full shrink-0"
              style={{ backgroundColor: chartColors[index] }}
              aria-hidden="true"
            />
            <span>{barangay.barangay}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
