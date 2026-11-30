import { useTranslation } from '@/hooks/useTranslation';
import { StatisticsSection } from '@/types/statistics';
import Section from '@/components/ui/Section';
import { SectionHeader } from '@/components/statistics/SectionHeader';

export default function ComptitiveSection() {
  const { t } = useTranslation('statistics');

  const competitiveness = t('competitiveness', {
    returnObjects: true,
  }) as StatisticsSection;

  return (
    <Section>
      <SectionHeader data={competitiveness} descriptionClass="text-gray-700" />
    </Section>
  );
}
