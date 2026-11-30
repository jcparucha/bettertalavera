import municipalityPopulationData from '../data/statistics/population-data.json';
import {
  BarangayPopulation,
  ChartData,
  MunicipalityPopulationsData,
} from '../types/statistics';

export const chartColors = [
  '#4f46e5',
  '#60a5fa',
  '#34d399',
  '#fbbf24',
  '#a78bfa',
  '#f472b6',
  '#fb7185',
  '#2dd4bf',
  '#f97316',
  '#94a3b8',
];

export const formatPopulation = (population: number) =>
  new Intl.NumberFormat('en-PH').format(population);

export const formatShare = (population: number, totalPopulation: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(population / totalPopulation);

const populationData =
  municipalityPopulationData as MunicipalityPopulationsData;

const sortedBarangays = populationData.barangays
  .map(barangay => ({
    ...barangay,
    // add `population_latest` property
    // sort `population_history` by YEAR in DESC order
    // get the first `population_history` population (latest) value
    population_latest: [...barangay.population_history].sort(
      (a, b) => b.year - a.year
    )[0].population,
  }))
  .sort(
    (first, second) =>
      second.population_latest - first.population_latest ||
      first.barangay.localeCompare(second.barangay)
  );

const topBarangays = sortedBarangays.slice(0, 10);

interface BarangayData {
  totalPopulation: number;
  largestPopulation: number;
  topBarangays: BarangayPopulation[];
  otherBarangays: BarangayPopulation[];
  chartData: ChartData[];
}

export const populationInfo = {
  totalPopulation: populationData.total_population,
  // the top barangay population count
  largestPopulation: sortedBarangays[0].population_latest,
  topBarangays: topBarangays,
  otherBarangays: sortedBarangays.slice(10),
  chartData: [
    ...topBarangays.map((barangay, index) => ({
      name: barangay.barangay,
      population: barangay.population_latest,
      fill: chartColors[index],
    })),
  ],
} satisfies BarangayData;
