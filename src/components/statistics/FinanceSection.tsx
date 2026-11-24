import Section from '../ui/Section';
import { SectionHeader } from './SectionHeader';
import { SectionHeaders } from './statistics';

const { finance } = SectionHeaders;

export default function FinanceSection() {
  return (
    <Section>
      <SectionHeader data={finance} descriptionClass="text-gray-700" />
    </Section>
  );
}
