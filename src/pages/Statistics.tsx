import SEO from '../components/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import Section from '../components/ui/Section';

export default function Statistics() {
  return (
    <>
      <SEO
        // TODO update SEO data
        title="Statistics"
        description="Official website of your local government. Access government services, information, and resources."
        keywords="Talavera population, barangays, local government data"
        url="/statistics"
      />
      <Section>
        <Breadcrumbs
          className="mb-8"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Statistics', href: '/statistics' },
          ]}
        />
        <Heading level={1}>Statistics</Heading>
      </Section>
    </>
  );
}
