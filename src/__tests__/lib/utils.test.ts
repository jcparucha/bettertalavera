import { describe, expect, it } from 'vitest';
import {
  cn,
  formatDate,
  formatHour,
  formatPopulation,
  formatShare,
  formatTime,
  truncateText,
} from '@/lib/utils';

describe('truncateText', () => {
  it('adds an ellipsis when text is longer than the limit', () => {
    expect(truncateText('Talavera', 5)).toBe('Talav...');
  });

  it('does not change text at the limit', () => {
    expect(truncateText('Talavera', 8)).toBe('Talavera');
  });
});

describe('date formatting', () => {
  it('formats a date for the Philippines locale', () => {
    expect(formatDate(new Date(2024, 0, 2, 12))).toBe('January 2, 2024');
  });

  it('formats a time in the requested timezone', () => {
    expect(formatTime(new Date('2024-01-02T00:05:00Z'), 'Asia/Manila')).toBe(
      '8:05 AM'
    );
  });

  it('formats an hour in the requested timezone', () => {
    expect(formatHour(new Date('2024-01-02T00:05:00Z'), 'Asia/Manila')).toBe(
      '8 AM'
    );
  });
});

describe('number and class formatting', () => {
  it('formats a population with grouping separators', () => {
    expect(formatPopulation(1234567)).toBe('1,234,567');
  });

  it('formats a share as a percentage with two decimal places', () => {
    expect(formatShare(1, 4)).toBe('25.00%');
  });

  it('keeps the later conflicting Tailwind class', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });
});
