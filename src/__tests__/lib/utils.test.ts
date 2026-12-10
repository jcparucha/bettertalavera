import {
  cn,
  convertToPercentage,
  formatDate,
  formatHour,
  formatMoney,
  formatPopulation,
  formatPopulationShare,
  formatShortMoney,
  formatTime,
  truncateText,
} from '@/lib/utils';
import { describe, expect, it } from 'vitest';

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
    expect(formatPopulationShare(1, 4)).toBe('25.00%');
  });

  it('formats money as Philippine pesos with two decimal places', () => {
    expect(formatMoney(146611512.26)).toBe('₱146,611,512.26');
    expect(formatMoney(1234)).toBe('₱1,234.00');
  });

  it('formats money with K, M, and B suffixes', () => {
    expect(formatShortMoney('₱644,268,759.30')).toBe('₱644.26M');
    expect(formatShortMoney('₱8,644,268,759.30')).toBe('₱8.64B');
    expect(formatShortMoney('₱8,644.30')).toBe('₱8.6K');
  });

  it('keeps values below one thousand unchanged', () => {
    expect(formatShortMoney('₱644.30')).toBe('₱644.30');
    expect(formatShortMoney(644.3)).toBe('₱644.30');
  });

  it('formats a value into a percentage', () => {
    expect(convertToPercentage(0.1234)).toBe('12.34%');
    expect(convertToPercentage(-0.5678)).toBe('-56.78%');
  });

  it('keeps the later conflicting Tailwind class', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });
});
