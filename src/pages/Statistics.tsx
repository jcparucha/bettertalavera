import BasicStatistics from '../components/sections/BasicStatistics';
import Hero from '../components/sections/Hero';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import Section from '../components/ui/Section';
import { Text } from '../components/ui/Text';

export default function Statistics() {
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
          <Heading level={1}>Municipal Statistics</Heading>
          <Text>Data and statistics about Talavera, Nueva Ecija</Text>
        </Hero>

        <Section>
          <BasicStatistics />

          <h1>UNDER CONSTRUTION</h1>
          <p>Data should be here</p>
        </Section>
      </>
    </>
  );
}
