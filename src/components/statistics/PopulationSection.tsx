import BarangayPopulation from '@/components/statistics/population/barangay';
import BarangayCensus from '@/components/statistics/population/census';
import { SectionHeader } from '@/components/statistics/SectionHeader';
import Section from '@/components/ui/Section';
import { useTranslation } from '@/hooks/useTranslation';
import { PopulationSubsection, StatisticsSection } from '@/types/statistics';
import MunicipalityGrownth from './population/growth';

export default function PopulationSection() {
  const { t } = useTranslation('statistics');

  const population = t('population', {
    returnObjects: true,
  }) as StatisticsSection<PopulationSubsection>;

  return (
    <Section>
      <SectionHeader data={population} descriptionClass="text-gray-700" />
      <BarangayPopulation data={population.subsections.byBarangay} />
      <BarangayCensus data={population.subsections.censusYears} />
      <MunicipalityGrownth data={population.subsections.growth} />
    </Section>
  );
}
