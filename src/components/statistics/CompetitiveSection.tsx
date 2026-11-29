import { useTranslation } from '../../hooks/useTranslation';
import { StatisticsSection } from '../../types/statistics';
import Section from '../ui/Section';
import { SectionHeader } from './SectionHeader';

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
