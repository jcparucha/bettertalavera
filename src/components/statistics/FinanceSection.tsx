import { useTranslation } from '../../hooks/useTranslation';
import { StatisticsSection } from '../../types/statistics';
import Section from '../ui/Section';
import { SectionHeader } from './SectionHeader';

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
