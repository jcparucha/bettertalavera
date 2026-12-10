import LucideIcon from '@/components/ui/LucideIcon';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { cn, formatMoney, formatShortMoney } from '@/lib/utils';
import { OverviewLabels } from '@/types/statistics';
import { Card } from '@bettergov/kapwa/card';

export function MoneyCard({
  index,
  type,
  value,
  yoyValue,
}: {
  index: number;
  type: OverviewLabels;
  value: number;
  yoyValue?: string;
}) {
  const { ref, visible } = useIntersectionObserver();

  const percentageChange = yoyValue ? Number.parseFloat(yoyValue) : undefined;

  const hasValidChange =
    percentageChange !== undefined && Number.isFinite(percentageChange);

  const trendIcon =
    !hasValidChange || percentageChange === 0
      ? undefined
      : percentageChange > 0
        ? 'TrendingUp'
        : 'TrendingDown';

  const isFavorable =
    type === 'expenditure'
      ? percentageChange !== undefined && percentageChange < 0
      : percentageChange !== undefined && percentageChange > 0;

  const trendTone =
    !hasValidChange || percentageChange === 0
      ? 'bg-gray-100 text-gray-600'
      : isFavorable
        ? 'bg-success-50 text-success-700'
        : 'bg-red-50 text-red-700';

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${index * 80}ms, transform 0.5s ease ${index * 80}ms`,
      }}
    >
      <Card className="h-full border-gray-200 bg-white shadow-sm" hoverable>
        <div className="flex h-full min-h-24 md:min-h-28 flex-col justify-between gap-1 md:gap-2 p-2 md:p-3 lg:p-5 text-left">
          <div className="flex min-h-6 justify-end">
            {yoyValue ? (
              <span
                aria-label={`Year-over-year change: ${yoyValue}`}
                className={cn([
                  'inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums',
                  trendTone,
                ])}
              >
                {yoyValue}
                {trendIcon && (
                  <span aria-hidden="true">
                    <LucideIcon size="sm" icon={trendIcon} />
                  </span>
                )}
              </span>
            ) : (
              <span className="text-xs font-medium text-gray-500">
                Baseline
              </span>
            )}
          </div>

          <h2
            className={cn([
              'font-mono font-bold leading-tight text-xl md:text-2xl lg:text-3xl text-gray-900 tabular-nums',
            ])}
            title={formatMoney(value)}
          >
            <span>{formatShortMoney(formatMoney(value))}</span>
          </h2>
          <p
            className={cn([
              'mb-0 font-mono text-xs sm:text-sm md:text-md text-gray-700 tabular-nums',
            ])}
          >
            {formatMoney(value)}
          </p>
        </div>
      </Card>
    </div>
  );
}

const labelIcons = {
  income: 'HandCoins',
  expenditure: 'ReceiptText',
  netIncome: 'Scale',
} as const;

export function MoneyLabel({
  index,
  label,
  type,
}: {
  index: number;
  label: string;
  type: OverviewLabels;
}) {
  const { ref, visible } = useIntersectionObserver();

  const icon = labelIcons[type];

  return (
    <div
      ref={ref}
      className="h-full statistics-overview-reveal"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${index * 80}ms, transform 0.5s ease ${index * 80}ms`,
      }}
    >
      <div className="h-full flex items-center border-0 gap-2 lg:gap-4 p-2">
        <div className="text-primary-600" aria-hidden="true">
          <LucideIcon size="lg" icon={icon} />
        </div>
        <h2
          className={cn([
            'font-semibold leading-relaxed text-sm md:text-lg text-gray-900',
          ])}
        >
          {label}
        </h2>
      </div>
    </div>
  );
}
