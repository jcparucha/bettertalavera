import municipalityPopulationData from '@/data/statistics/population-data.json';
import {
  AreaNames,
  BarangayPopulation,
  LineChartData,
  MunicipalityPopulationData,
  PieChartData,
  PopulationHistory,
} from '@/types/statistics';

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

const populationData = municipalityPopulationData as MunicipalityPopulationData;

/***********************
 * BARANGAY POPULATION *
 ***********************/

const sortedBarangays = populationData.barangays
  .map(barangay => ({
    ...barangay,
    // add `population_latest` property
    population_latest: getLatestPopulation(
      barangay.population_history,
      barangay.barangay
    ).population,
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
}

export const barangayData = {
  totalPopulation: getLatestPopulation(
    populationData.population_history,
    'Talavera'
  ).population,
  // the top barangay population count
  largestPopulation: sortedBarangays[0].population_latest,
  topBarangays: topBarangays,
  otherBarangays: sortedBarangays.slice(10),
} satisfies BarangayData;

export const barangayPieChartData: PieChartData[] = [
  ...topBarangays.map((barangay, index) => ({
    name: barangay.barangay,
    population: barangay.population_latest,
    fill: chartColors[index],
  })),
];

/*******************
 * BARANGAY CENSUS *
 *******************/

export const barangayCensusYears = topBarangays[0].population_history.map(
  ({ year }) => year
);

export const barangayLineChartData: LineChartData[] = barangayCensusYears.map(
  year => {
    const populationByBarangay: LineChartData = { year };

    barangayData.topBarangays.forEach(barangay => {
      const census = barangay.population_history.find(
        history => history.year === year
      );

      if (census) {
        populationByBarangay[barangay.barangay] = census.population;
      }
    });

    return populationByBarangay;
  }
);

/***********************
 * MUNICIPALITY GROWTH *
 ***********************/

function getLatestPopulation(
  history: PopulationHistory[],
  name: AreaNames
): PopulationHistory {
  if (history.length === 0) {
    throw new Error('Population history is empty');
  }

  // sort `population_history` by YEAR in DESC order
  // get the first `population_history` population (latest) value
  const latest = [...history].sort((a, b) => b.year - a.year)[0];

  if (!latest) {
    throw new Error(`Population history is empty for ${name}`);
  }

  return latest;
}
