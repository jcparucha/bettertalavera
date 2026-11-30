import { useTranslation } from '@/hooks/useTranslation';
import { StatisticsSection } from '@/types/statistics';
import Section from '@/components/ui/Section';
import BarangayPopulation from '@/components/statistics/population/barangay';
import BarangayCensus from '@/components/statistics/population/census';
import { SectionHeader } from '@/components/statistics/SectionHeader';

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
