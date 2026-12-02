import { IconName } from '@/types/icons';

export type PopulationSubsection = 'byBarangay' | 'censusYears' | 'growth';
export type FinanceSubsection = 'income' | 'spending' | 'borrowing';

export interface StatisticsData {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  iconLabel: string;
  source?: string;
}

export interface StatisticsSection<
  TSubsection extends string = string,
> extends StatisticsData {
  subsections: Record<TSubsection, StatisticsData>;
}

export type PieChartData = {
  name: string;
  population: number;
  fill: string;
};

export type BarangayLineChartData = {
  year: number;
} & Partial<Record<BarangayName, number>>;

export type MunicipalityAreaChartData = {
  label: number;
  population: number;
};

type MunicipalityName = 'Talavera';

export const barangayNames = [
  'Andal Alino',
  'Bagong Sikat',
  'Bagong Silang',
  'Bakal I',
  'Bakal II',
  'Bakal III',
  'Baluga',
  'Bantug',
  'Bantug Hacienda',
  'Bantug Hamog',
  'Bugtong na Buli',
  'Bulac',
  'Burnay',
  'Calipahan',
  'Campos',
  'Casulucan Este',
  'Collado',
  'Dimasalang Norte',
  'Dimasalang Sur',
  'Dinarayat',
  'Esguerra District',
  'Gulod',
  'Homestead I',
  'Homestead II',
  'Cabubulaonan',
  'Caaniplahan',
  'Caputican',
  'Kinalanguyan',
  'La Torre',
  'Lomboy',
  'Mabuhay',
  'Maestrang Kikay',
  'Mamandil',
  'Marcos District',
  'Purok Matias',
  'Matingkis',
  'Minabuyoc',
  'Pag-asa',
  'Paludpod',
  'Pantoc Bulac',
  'Pinagpanaan',
  'Poblacion Sur',
  'Pula',
  'Pulong San Miguel',
  'Sampaloc',
  'San Miguel na Munti',
  'San Pascual',
  'San Ricardo',
  'Sibul',
  'Sicsican Matanda',
  'Tabacao',
  'Tagaytay',
  'Valle',
] as const;

export type BarangayName = (typeof barangayNames)[number];

export type AreaNames = MunicipalityName | BarangayName;

export type UrbanRural = 'Urban' | 'Rural';

export interface PopulationHistory {
  population: number;
  year: number;
}

export interface BarangayPopulationRecord {
  barangay: BarangayName;
  ten_digit_code: string;
  correspondence_code: string;
  urban_rural: UrbanRural;
  population_history: PopulationHistory[];
}

export interface BarangayPopulation extends BarangayPopulationRecord {
  population_latest: number;
}

export interface MunicipalityPopulationData {
  municipality: MunicipalityName;
  as_of: string;
  total_barangays: number;
  population_source: string;
  population_history: PopulationHistory[];
  barangays: BarangayPopulationRecord[];
}
