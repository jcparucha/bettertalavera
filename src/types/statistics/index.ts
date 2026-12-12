import { IconName } from '../icons';

export * from './competitiveIndex';
export * from './finance';
export * from './population';

export interface StatisticsData<
  TLabels extends object = Record<string, string>,
> {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  iconLabel: string;
  source?: string;
  labels?: TLabels;
}

export interface StatisticsSection<
  TSubsection extends string = string,
  TLabels extends object = Record<string, string>,
> extends StatisticsData<TLabels> {
  subsections: Record<TSubsection, StatisticsData>;
}
