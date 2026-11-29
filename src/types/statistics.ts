import { IconName } from './icons';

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

export type UrbanRural = 'Urban' | 'Rural';

export interface PopulationRecord {
  population: number;
  year: number;
}

export interface BarangayPopulation {
  barangay: string;
  ten_digit_code: string;
  correspondence_code: string;
  urban_rural: UrbanRural;
  population_latest: number;
  population_history: PopulationRecord[];
}

export interface MunicipalityPopulationsData {
  municipality: string;
  as_of: string;
  total_barangays: number;
  population_census_year: number;
  population_source: string;
  total_population: number;
  population_history: PopulationRecord[];
  barangays: BarangayPopulation[];
}
