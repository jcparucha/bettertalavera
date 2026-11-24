import Section from '../ui/Section';
import { SectionHeader } from './SectionHeader';
import { SectionHeaders } from './statistics';

const { competitiveness } = SectionHeaders;

export default function ComptitiveSection() {
  return (
    <Section>
      <SectionHeader data={competitiveness} descriptionClass="text-gray-700" />
    </Section>
  );
}
