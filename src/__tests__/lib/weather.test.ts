import { describe, expect, it } from 'vitest';
import { describeWeather } from '@/lib/weather';

describe('describeWeather', () => {
  it.each([
    [0, true, 'Clear sky', 'Sun'],
    [0, false, 'Clear sky', 'Moon'],
    [1, true, 'Mainly clear', 'Sun'],
    [2, true, 'Partly cloudy', 'CloudSun'],
    [2, false, 'Partly cloudy', 'Cloud'],
    [3, true, 'Overcast', 'Cloud'],
    [45, false, 'Foggy', 'Cloud'],
    [51, true, 'Drizzle', 'CloudDrizzle'],
    [61, true, 'Rain', 'CloudRain'],
    [71, true, 'Snow', 'CloudSnow'],
    [95, true, 'Thunderstorm', 'CloudLightning'],
    [999, true, 'Conditions unavailable', 'Cloud'],
  ] as const)(
    'maps code %i and isDay=%s to the expected condition',
    (code, isDay, label, icon) => {
      expect(describeWeather(code, isDay)).toEqual({ label, icon });
    }
  );
});
