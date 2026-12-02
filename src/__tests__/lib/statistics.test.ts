import { describe, expect, it } from 'vitest';
import { censusYears, lineChartData, populationInfo } from '@/lib/statistics';

describe('populationInfo', () => {
  it('uses the latest municipality census population', () => {
    expect(populationInfo.totalPopulation).toBe(137444);
  });

  it('ranks the ten largest barangays by their latest population', () => {
    expect(
      populationInfo.topBarangays.map(({ barangay, population_latest }) => [
        barangay,
        population_latest,
      ])
    ).toEqual([
      ['Bakal III', 6863],
      ['San Pascual', 6485],
      ['Pinagpanaan', 5534],
      ['Calipahan', 5520],
      ['Bantug', 4963],
      ['Pag-asa', 4904],
      ['La Torre', 4820],
      ['Tabacao', 4810],
      ['Maestrang Kikay', 3997],
      ['Bakal I', 3835],
    ]);

    expect(populationInfo.otherBarangays).toHaveLength(43);
  });

  it('aligns census years and chart values with the top barangays', () => {
    expect(censusYears).toEqual([2000, 2010, 2015, 2020, 2024]);
    expect(lineChartData).toHaveLength(censusYears.length);
    expect(lineChartData.at(-1)).toMatchObject({
      year: 2024,
      'Bakal III': 6863,
      'San Pascual': 6485,
    });
  });
});
