import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import BasicStatistics from '@/components/sections/BasicStatistics';
import { Heading } from '@/components/ui/Heading';
import LucideIcon from '@/components/ui/LucideIcon';
import Section from '@/components/ui/Section';

export default function StatisticsSection() {
  const { t } = useTranslation();

  return (
    <Section>
      <div className="flex gap-1 flex-col md:flex-row md:justify-between items-center mb-4">
        <Heading level={2} className="mb-0 md:mb-4">
          {t('statistics.title')}
        </Heading>
        <Link
          to="/statistics"
          className="text-sm font-semibold text-primary-700 hover:text-primary-800 flex items-center gap-1 transition-colors"
        >
          {t('statistics.viewProfile')}
          <LucideIcon icon="MoveRight" />
        </Link>
      </div>
      <BasicStatistics />
    </Section>
  );
}
