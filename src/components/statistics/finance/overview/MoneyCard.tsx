import LucideIcon from '@/components/ui/LucideIcon';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { cn, formatMoney, formatShortMoney } from '@/lib/utils';
import { OverviewLabels } from '@/types/statistics';
import { Card } from '@bettergov/kapwa/card';

const moneyCardUI = {
  income: {
    card: 'border-success-200 bg-linear-30 from-success-50/25 to-success-50',
    money: 'text-success-700',
    label: 'text-success-500',
    yoy: 'bg-success-500 text-success-100',
  },
  expenditure: {
    card: 'border-secondary-200 bg-linear-30 from-secondary-50/25 to-secondary-50',
    money: 'text-secondary-600',
    label: 'text-secondary-500/80',
    yoy: 'bg-secondary-500 text-secondary-100',
  },
  netIncome: {
    card: '',
    money: 'text-gray-800',
    label: 'text-gray-700',
    yoy: 'bg-gray-700 text-gray-100',
  },
};

export function MoneyCard({
  index,
  type,
  value,
  yoyValue,
}: {
  index: number;
  type: OverviewLabels;
  value: number;
  yoyValue: string;
}) {
  const { ref, visible } = useIntersectionObserver();

  const cardUI = moneyCardUI[type];

  const icon =
    yoyValue != '' && yoyValue.charAt(0) === '-'
      ? 'TrendingDown'
      : 'TrendingUp';

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${index * 80}ms, transform 0.5s ease ${index * 80}ms`,
      }}
    >
      <Card className={cn(['h-full', cardUI.card])} hoverable>
        <div className="p-2 md:p-4 text-left">
          <div className="flex gap-1 justify-center mb-2">
            <h4
              className={cn([
                'flex gap-1 items-center rounded-full w-fit px-2 py-1',
                cardUI.yoy,
              ])}
            >
              <span className="text-mono font-semibold text-xs md:text-sm">
                {yoyValue ? yoyValue : '---'}
              </span>
              {yoyValue && <LucideIcon size="sm" icon={icon} />}
            </h4>
          </div>

          <h2
            className={cn([
              'font-mono font-bold leading-relaxed text-base md:text-2xl',
              cardUI.money,
            ])}
            title={formatMoney(value)}
          >
            <span>{formatShortMoney(formatMoney(value))}</span>
          </h2>
          <p
            className={cn([
              'mb-0 font-mono text-xs md:text-base',
              cardUI.label,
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
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${index * 80}ms, transform 0.5s ease ${index * 80}ms`,
      }}
      className="h-full"
    >
      <div className="h-full flex items-center border-0 gap-2 p-2">
        <div className="bg-primary-50 text-primary-600 p-3 rounded-md w-12 h-12">
          <LucideIcon icon={icon} />
        </div>
        <h2
          className={cn([
            'font-bold leading-relaxed text-sm md:text-lg text-gray-900',
          ])}
        >
          {label}
        </h2>
      </div>
    </div>
  );
}
