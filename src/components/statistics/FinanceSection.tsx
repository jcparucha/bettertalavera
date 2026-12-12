import { SectionHeader } from '@/components/statistics/SectionHeader';
import Section from '@/components/ui/Section';
import { useTranslation } from '@/hooks/useTranslation';
import {
  FinanceSubsection,
  IncomeLabelStructure,
  OverviewLabelStructure,
  StatisticsData,
  StatisticsSection,
} from '@/types/statistics';
import { FinancialIncome } from './finance/income';
import { OtherCashFlow } from './finance/others';
import { AnnualOverview } from './finance/overview';
import { QuarterlyOverview } from './finance/quarterly';
import { FinancialExpenditure } from './finance/spending';

type FinanceStatisticsSection = Omit<
  StatisticsSection<FinanceSubsection>,
  'subsections'
> & {
  subsections: Record<FinanceSubsection, StatisticsData> & {
    overview: StatisticsData<OverviewLabelStructure>;
    income: StatisticsData<IncomeLabelStructure>;
  };
};

export default function FinanceSection() {
  const { t } = useTranslation('statistics');

  const finance = t('finance', {
    returnObjects: true,
  }) as FinanceStatisticsSection;

  return (
    <Section>
      <SectionHeader data={finance} descriptionClass="text-gray-700" />
      <AnnualOverview data={finance.subsections.overview} />
      <FinancialIncome data={finance.subsections.income} />
      <FinancialExpenditure data={finance.subsections.spending} />
      <OtherCashFlow data={finance.subsections.otherCashFlow} />
      <QuarterlyOverview data={finance.subsections.quarterly} />
    </Section>
  );
}
