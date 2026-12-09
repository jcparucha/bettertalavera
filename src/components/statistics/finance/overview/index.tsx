import { Text } from '@/components/ui/Text';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { annualFinancialData } from '@/lib/statistics';
import { cn, formatMoney, formatShortMoney } from '@/lib/utils';
import { FinancialYears, StatisticsData } from '@/types/statistics';
import { Card, CardContent } from '@bettergov/kapwa/card';
import { SectionHeader } from '../../SectionHeader';

const financialData = annualFinancialData;

const years = Object.keys(financialData) as FinancialYears[];

export function AnnualOverview({ data }: { data: StatisticsData }) {
  return (
    <>
      <div className="py-12">
        <SectionHeader
          headerLevel={3}
          data={data}
          descriptionClass="text-gray-700"
        />
      </div>

      <div className="flex gap-4 justify-center">
        {years.map((year, index) => {
          // console.log(financialData[year]);
          const annualData = financialData[year];

          return (
            annualData && (
              <div key={year} className="space-y-4">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {annualData.fiscal_year}
                  </h3>
                  <p className="text-sm italic text-gray-700">
                    ({annualData.status})
                  </p>
                </div>
                <MoneyCard
                  index={index}
                  type="income"
                  title="Money Collected"
                  value={annualData.headline.total_operating_income}
                />
                <MoneyCard
                  index={index + 1}
                  type="expenditure"
                  title="Everyday Spending"
                  value={annualData.headline.total_operating_expenditures}
                />
                <MoneyCard
                  index={index + 2}
                  type="netIncome"
                  title="Net Operating Income"
                  value={annualData.headline.operating_surplus}
                />
              </div>
            )
          );
        })}
      </div>
    </>
  );
}

type MoneyCardUI = 'income' | 'expenditure' | 'netIncome';

const moneyCardUI = {
  income: {
    card: 'border-success-200 bg-linear-30 from-success-50/25 to-success-50',
    money: 'text-success-700',
    label: 'text-success-500',
  },
  expenditure: {
    card: 'border-secondary-200 bg-linear-30 from-secondary-50/25 to-secondary-50',
    money: 'text-secondary-600',
    label: 'text-secondary-500/80',
  },
  netIncome: {
    card: '',
    money: 'text-gray-800',
    label: 'text-gray-700',
  },
};

function MoneyCard({
  index,
  type,
  title,
  value,
}: {
  index: number;
  type: MoneyCardUI;
  title: string;
  value: number;
}) {
  const { ref, visible } = useIntersectionObserver();

  const cardUI = moneyCardUI[type];

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${index * 80}ms, transform 0.5s ease ${index * 80}ms`,
      }}
    >
      <Card className={cardUI.card} hoverable>
        <CardContent className="text-center">
          <h2
            className={cn([
              'font-mono font-bold leading-relaxed text-xl md:text-3xl',
              cardUI.money,
            ])}
          >
            {formatShortMoney(formatMoney(value))}
          </h2>
          <Text size="sm" className={cn(['mb-0 font-mono', cardUI.label])}>
            ({formatMoney(value)})
          </Text>
          <Text size="md" className={cn(['mb-0 font-medium', cardUI.label])}>
            {title}
          </Text>
        </CardContent>
      </Card>
    </div>
  );
}
