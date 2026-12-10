import { IconName } from '../icons';
import { OverviewLabels } from './finance';

export * from './competitiveIndex';
export * from './finance';
export * from './population';

export interface StatisticsData {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  iconLabel: string;
  source?: string;
  labels?: Record<OverviewLabels, string>;
}

export interface StatisticsSection<
  TSubsection extends string = string,
> extends StatisticsData {
  subsections: Record<TSubsection, StatisticsData>;
}
