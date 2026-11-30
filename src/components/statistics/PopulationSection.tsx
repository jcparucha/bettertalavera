import { useTranslation } from '../../hooks/useTranslation';
import { StatisticsSection } from '../../types/statistics';
import Section from '../ui/Section';
import BarangayPopulation from './population/barangay';
import BarangayCensus from './population/census';
import { SectionHeader } from './SectionHeader';

export default function PopulationSection() {
  const { t } = useTranslation('statistics');

  const population = t('population', {
    returnObjects: true,
  }) as StatisticsSection;

  return (
    <Section>
      <SectionHeader data={population} descriptionClass="text-gray-700" />
      <BarangayPopulation data={population.subsections.byBarangay} />
      <BarangayCensus data={population.subsections.censusYears} />
    </Section>
  );
}
