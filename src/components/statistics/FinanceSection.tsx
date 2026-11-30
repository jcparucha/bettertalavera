import { useTranslation } from '@/hooks/useTranslation';
import { StatisticsSection } from '@/types/statistics';
import Section from '@/components/ui/Section';
import { SectionHeader } from '@/components/statistics/SectionHeader';

export default function FinanceSection() {
  const { t } = useTranslation('statistics');

  const finance = t('finance', {
    returnObjects: true,
  }) as StatisticsSection;

  return (
    <Section>
      <SectionHeader data={finance} descriptionClass="text-gray-700" />
    </Section>
  );
}
