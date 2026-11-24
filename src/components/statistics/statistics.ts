import { IconName } from '../../types/icons';

export interface StatisticsData {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  iconLabel: string;
  source?: string;
}

export interface StatisticsSection extends StatisticsData {
  subsections: Record<string, StatisticsData>;
}

//  TODO - double check if still needed, else use the one in translations
export const SectionHeaders = {
  overview: {
    id: 'overview',
    title: 'Municipal Statistics',
    description:
      'Key facts about Talavera at a glance: population, barangays, income class, and land area.',
    icon: 'LayoutDashboard',
    iconLabel: 'Overview',
    subsections: {},
  },
  population: {
    id: 'population',
    title: 'Municipal Population',
    description:
      'How many people live in Talavera and its 53 barangays, and how the population has changed across census years.',
    icon: 'Users',
    iconLabel: 'Population',
    subsections: {
      byBarangay: {
        id: 'population-2024',
        title: '2024 Census by Barangay',
        description:
          'How the 2024 population is spread across the 53 barangays',
        icon: 'ChartBar',
        iconLabel: 'By barangay',
        source: '',
      },
      censusYears: {
        id: 'population-census-years',
        title: 'Population by Census Year',
        description:
          'Compare how selected barangays have grown across census years.',
        icon: 'ChartLine',
        iconLabel: 'Census years',
        source: '',
      },
      growth: {
        id: 'population-growth',
        title: 'Total Population Growth',
        description:
          'How much Talavera’s total population has grown in percentage.',
        icon: 'TrendingUp',
        iconLabel: 'Growth',
        source: '',
      },
    },
  },
  finance: {
    id: 'finance',
    title: 'Municipal Finance',
    description:
      'Where the municipality’s money comes from, where it goes, and how much it spends on projects and borrows, comparing FY 2024 and FY 2025.',
    icon: 'Banknote',
    iconLabel: 'Finance',
    subsections: {
      income: {
        id: 'finance-income',
        title: 'Where the Money Comes From',
        description:
          'Regular income, local revenue, and National Tax Allotment, and how much the municipality depends on each.',
        icon: 'HandCoins',
        iconLabel: 'Income',
        source: '',
      },
      spending: {
        id: 'finance-spending',
        title: 'Where the Money Goes',
        description:
          'Spending by sector: general public services, social services, economic services, and debt interest.',
        icon: 'ReceiptText',
        iconLabel: 'Spending',
        source: '',
      },
      borrowing: {
        id: 'finance-capital-borrowing',
        title: 'Capital Spending and Borrowing',
        description:
          'How much was spent on projects, how much was borrowed and repaid, and what debt payments take from regular income.',
        icon: 'Construction',
        iconLabel: 'Borrowing',
        source: '',
      },
    },
  },
  competitiveness: {
    id: 'competitiveness',
    title: 'Municipal Competitiveness',
    description:
      'How Talavera scores on the DTI Cities and Municipalities Competitiveness Index (CMCI), overall and by pillar.',
    icon: 'Trophy',
    iconLabel: 'Competitiveness',
    source: '',
    subsections: {},
  },
} satisfies Record<string, StatisticsSection>;
