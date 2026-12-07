import { SectionHeader } from '@/components/statistics/SectionHeader';
import Section from '@/components/ui/Section';
import { useTranslation } from '@/hooks/useTranslation';
import { FinanceSubsection, StatisticsSection } from '@/types/statistics';
import { AnnualOverview } from './finance/overview';

export default function FinanceSection() {
  const { t } = useTranslation('statistics');

  const finance = t('finance', {
    returnObjects: true,
  }) as StatisticsSection<FinanceSubsection>;

  return (
    <Section>
      <SectionHeader data={finance} descriptionClass="text-gray-700" />

      <AnnualOverview data={finance.subsections.overview} />
    </Section>
  );
}
