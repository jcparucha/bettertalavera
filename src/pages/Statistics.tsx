import BasicStatistics from '../components/sections/BasicStatistics';
import Hero from '../components/sections/Hero';
import SEO from '../components/SEO';
import ComptitiveSection from '../components/statistics/CompetitiveSection';
import FinanceSection from '../components/statistics/FinanceSection';
import PopulationSection from '../components/statistics/PopulationSection';
import { SectionHeader } from '../components/statistics/SectionHeader';
import { StatisticsSection } from '../components/statistics/statistics';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Section from '../components/ui/Section';
import { useTranslation } from '../hooks/useTranslation';

export default function Statistics() {
  const { t } = useTranslation('statistics');

  const overview = t('overview', {
    returnObjects: true,
  }) as StatisticsSection;

  return (
    <>
      <SEO
        // TODO update SEO data
        title="Statistics"
        description="Key statistics for Talavera — population, barangays, income and expenditures, and competitiveness"
        keywords="Talavera population, barangays, local government data"
        url="/statistics"
      />
      <>
        <Section className="pb-0">
          <Breadcrumbs
            className="mb-8"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Statistics', href: '/statistics' },
            ]}
          />
        </Section>

        <Hero>
          <SectionHeader data={overview} />
        </Hero>

        <Section>
          <BasicStatistics />
        </Section>

        <PopulationSection />

        <FinanceSection />

        <ComptitiveSection />
      </>
    </>
  );
}
