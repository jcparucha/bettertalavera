import { useTranslation } from '@/hooks/useTranslation';
import { Heading } from '@/components/ui/Heading';
import Section from '@/components/ui/Section';
import Facts from '@/components/home/history/Facts';
import Timeline from '@/components/home/history/Timeline';

export default function HistorySection() {
  const { t } = useTranslation('history');

  return (
    <Section>
      <Heading level={2}>{t('title')}</Heading>
      <div className="grid lg:grid-cols-3 gap-4">
        <Timeline className="lg:col-span-2" />
        <Facts />
      </div>
    </Section>
  );
}
