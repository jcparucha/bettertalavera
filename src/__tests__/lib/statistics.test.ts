import {
  barangayCensusYears,
  barangayData,
  barangayLineChartData,
} from '@/lib/statistics';
import { describe, expect, it } from 'vitest';

describe('Population: barangayData', () => {
  it('uses the latest municipality census population', () => {
    expect(barangayData.totalPopulation).toBe(137444);
  });

  it('ranks the ten largest barangays by their latest population', () => {
    expect(
      barangayData.topBarangays.map(({ barangay, population_latest }) => [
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

    expect(barangayData.otherBarangays).toHaveLength(43);
  });

  it('aligns census years and chart values with the top barangays', () => {
    expect(barangayCensusYears).toEqual([2000, 2010, 2015, 2020, 2024]);
    expect(barangayLineChartData).toHaveLength(barangayCensusYears.length);
    expect(barangayLineChartData.at(-1)).toMatchObject({
      year: 2024,
      'Bakal III': 6863,
      'San Pascual': 6485,
    });
  });
});
