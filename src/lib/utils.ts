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

export const formatShare = (population: number, totalPopulation: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(population / totalPopulation);
