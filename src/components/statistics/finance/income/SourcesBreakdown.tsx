import { formatMoney, formatShortMoney } from '@/lib/utils';
import { IncomeLabelStructure, IncomeSources } from '@/types/statistics';
import { ProgressBar } from './ProgressBar';

export function SourcesBreakdown({
  labels,
  incomeSources,
}: {
  labels: IncomeLabelStructure;
  incomeSources: IncomeSources;
}) {
  const sortedSources = incomeSources.breakdown.sort(
    (a, b) => b.amount - a.amount
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="uppercase font-bold text-lg text-center text-gray-800">
          Income Breakdown by Source
        </h2>
        <p className="text-sm text-center text-gray-700">
          <span className="">Ranked Highest to Lowest</span>
        </p>
      </div>

      <ul className="container space-y-2">
        {sortedSources.map((source, index) => {
          const pct = source.share_pct + '%';

          return (
            <li key={source.id} className="">
              <h3 className="text-gray-700">
                <span
                  aria-label={`Rank ${index + 1}`}
                  className={`size-7 text-xs font-semibold`}
                >
                  #{index + 1}.
                </span>
                &nbsp;
                <span>{labels[source.id]}</span>
              </h3>
              <div className="flex gap-4">
                <div className="w-full h-8 bg-gray-200">
                  <ProgressBar widthPct={pct} style="primary" />
                </div>
                <div className="w-50">
                  <span className="money-text">
                    {formatShortMoney(formatMoney(source.amount))}
                  </span>
                  &nbsp;<span className="percentage">({pct})</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
