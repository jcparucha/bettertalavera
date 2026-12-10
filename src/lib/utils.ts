import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatTime(time: Date, timezone: string) {
  return new Intl.DateTimeFormat('en-PH', {
    hour: 'numeric',
    minute: 'numeric',
    timeZone: timezone,
  }).format(time);
}

export function formatHour(time: Date, timezone: string) {
  return new Intl.DateTimeFormat('en-PH', {
    hour: 'numeric',
    timeZone: timezone,
  }).format(time);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const formatPopulation = (population: number) =>
  new Intl.NumberFormat('en-PH').format(population);

export const formatPopulationShare = (
  population: number,
  totalPopulation: number
) =>
  new Intl.NumberFormat('en-PH', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(population / totalPopulation);

export const formatMoney = (money: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(money);

export const formatShortMoney = (money: number | string): string => {
  const amount =
    typeof money === 'number' ? money : Number(money.replace(/[₱,]/g, ''));

  if (!Number.isFinite(amount)) {
    throw new RangeError('Money value must be a finite number');
  }

  const absoluteAmount = Math.abs(amount);
  if (absoluteAmount < 1_000) {
    return typeof money === 'string' ? money : formatMoney(amount);
  }

  const [divisor, suffix, fractionDigits] =
    absoluteAmount >= 1_000_000_000
      ? [1_000_000_000, 'B', 2]
      : absoluteAmount >= 1_000_000
        ? [1_000_000, 'M', 2]
        : [1_000, 'K', 1];

  const factor = 10 ** fractionDigits;

  const shortAmount = Math.trunc((amount / divisor) * factor) / factor;

  return (
    new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(shortAmount) + suffix
  );
};

export const convertToPercentage = (value: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  }).format(value);
