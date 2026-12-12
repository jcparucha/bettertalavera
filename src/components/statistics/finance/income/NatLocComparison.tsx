import {
  convertToPercentage,
  formatMoney,
  formatShortMoney,
} from '@/lib/utils';
import { FinancialYears } from '@/types/statistics';
import { ProgressBar } from './ProgressBar';

export function NatLocComparison({
  activeYear,
  totalIncome,
  totalExternal,
  totalLocal,
}: {
  activeYear: FinancialYears;
  totalIncome: number;
  totalExternal: number;
  totalLocal: number;
}) {
  const totalExternalPct = convertToPercentage(
    totalIncome === 0 ? 0 : totalExternal / totalIncome
  );

  const totalLocalPct = convertToPercentage(
    totalIncome === 0 ? 0 : totalLocal / totalIncome
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="uppercase font-bold text-lg text-center text-gray-800">
          National vs Local
        </h2>
        {totalIncome && (
          <p className="text-sm text-center text-gray-700">
            <span className="">{activeYear}</span>
            &nbsp;Total:&nbsp;
            <span className="money-text">
              {formatShortMoney(formatMoney(totalIncome))}
            </span>
          </p>
        )}
      </div>

      <div className="w-full space-y-4">
        <div className="w-full h-8 bg-gray-200 rounded-sm flex text-sm">
          <ProgressBar
            barText={totalExternalPct}
            widthPct={totalExternalPct}
            style="primary"
            className="border-r-2 border-primary-600"
          />

          <ProgressBar
            barText={totalLocalPct}
            widthPct={totalLocalPct}
            style="secondary"
          />
        </div>

        <ul className="list-disc list-inside text-gray-700">
          <li>
            National / External (Blue):&nbsp;
            <span className="money-text">
              {formatShortMoney(formatMoney(totalExternal))}
            </span>
            &nbsp;
            <span className="percentage">({totalExternalPct})</span>
            &nbsp;— NTA & National Shares
          </li>
          <li>
            Collected Locally (Green):&nbsp;
            <span className="money-text">
              {formatShortMoney(formatMoney(totalLocal))}
            </span>
            &nbsp;
            <span className="percentage">({totalLocalPct})</span>
            &nbsp;— Taxes, Fees, & Charges
          </li>
        </ul>
      </div>
    </div>
  );
}
