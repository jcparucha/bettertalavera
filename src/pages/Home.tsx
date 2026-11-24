import GovernmentActivitySection from '../components/home/GovernmentActivitySection';
import HistorySection from '../components/home/HistorySection';
import ServicesSection from '../components/home/ServicesSection';
import StatisticsSection from '../components/home/StatisticsSections';
import WeatherMapSection from '../components/home/WeatherMapSection';
import Hero from '../components/sections/Hero';
import SEO from '../components/SEO';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import { useTranslation } from '../hooks/useTranslation';

const Home: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title="Home"
        description="Official website of your local government. Access government services, information, and resources."
        keywords="government, local government, services, public services, civic services"
      />
      <main className="grow">
        <Hero>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left section with title and search */}
            <div className="animate-fade-in">
              <Text transform="uppercase">Welcome to</Text>
              <Heading>{import.meta.env.VITE_GOVERNMENT_NAME}</Heading>
              <Text>{t('hero.subtitle')}</Text>
            </div>
          </div>
        </Hero>
        <ServicesSection />
        <GovernmentActivitySection />
        <StatisticsSection />
        <WeatherMapSection />
        <HistorySection />
      </main>
    </>
  );
};

export default Home;
