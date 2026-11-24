import { useTranslation } from '../../hooks/useTranslation';
import Section from '../ui/Section';
import BarangayPopulation from './population';
import { SectionHeader } from './SectionHeader';
import { StatisticsSection } from './statistics';

export default function PopulationSection() {
  const { t } = useTranslation('statistics');

  const population = t('population', {
    returnObjects: true,
  }) as StatisticsSection;

  return (
    <Section>
      <SectionHeader data={population} descriptionClass="text-gray-700" />

      <BarangayPopulation data={population.subsections.byBarangay} />
    </Section>
  );
}
