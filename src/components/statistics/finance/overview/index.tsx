import { annualFinancialData, financialYears } from '@/lib/statistics';
import { convertToPercentage } from '@/lib/utils';
import {
  FinancialYears,
  OverviewLabels,
  OverviewLabelStructure,
  StatisticsData,
} from '@/types/statistics';
import React from 'react';
import { SectionHeader } from '../../SectionHeader';
import { MoneyCard, MoneyLabel } from './MoneyCard';

type AnnualDataObj = {
  income: number;
  expenditure: number;
  netIncome: number;
};

type AnnualYoY = Partial<
  Record<FinancialYears, Record<keyof AnnualDataObj, string>>
>;

type AnnualData = Record<FinancialYears, AnnualDataObj>;

const financialData = annualFinancialData;

const annualData = Object.fromEntries(
  financialYears.map(year => [
    year,
    {
      income: financialData[year]?.headline.total_operating_income ?? 0,
      expenditure:
        financialData[year]?.headline.total_operating_expenditures ?? 0,
      netIncome: financialData[year]?.headline.operating_surplus ?? 0,
    },
  ])
) as AnnualData;

const initialAnnualYoY: AnnualYoY = {};

// Year-over-Year
const annualYoY = financialYears.reduce((result, year, index) => {
  // check if have previous year to compare with, else skip
  const previousYear = financialYears[index - 1];

  if (!previousYear) return result; // on initial loop, return initialAnnualYoY

  const previousData = annualData[previousYear];
  const currentData = annualData[year];

  result[year] = {
    income: convertToPercentage(
      (currentData.income - previousData.income) / previousData.income
    ),
    expenditure: convertToPercentage(
      (currentData.expenditure - previousData.expenditure) /
        previousData.expenditure
    ),
    netIncome: convertToPercentage(
      (currentData.netIncome - previousData.netIncome) / previousData.netIncome
    ),
  };

  return result;
}, initialAnnualYoY);

export function AnnualOverview({
  data,
}: {
  data: StatisticsData<OverviewLabelStructure>;
}) {
  const overviewLabels = Object.keys(data.labels ?? {});

  return (
    <>
      <div className="py-12">
        <SectionHeader
          headerLevel={3}
          data={data}
          descriptionClass="text-gray-700"
        />
      </div>

      <div className="grid grid-cols-3 gap-2 md:gap-4 justify-center items-center responsive-container">
        <div>{/* Empty label */}</div>

        {financialYears.map(
          (year, index) =>
            financialData[year] && (
              <div className="text-center" key={index}>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                  {financialData[year].fiscal_year}
                </h3>
                <p className="text-sm text-gray-700">
                  {financialData[year].status}
                </p>
              </div>
            )
        )}

        {overviewLabels.length > 0 &&
          overviewLabels.map((type, index) => {
            const labelType = type as OverviewLabels;

            return (
              data.labels?.[labelType] && (
                <React.Fragment key={type}>
                  <MoneyLabel
                    key={type}
                    index={index}
                    type={labelType}
                    label={data.labels[labelType]}
                  />

                  {financialYears.map(year => (
                    <MoneyCard
                      key={year}
                      index={index}
                      type={labelType}
                      value={annualData[year][labelType]}
                      yoyValue={
                        annualYoY[year] ? annualYoY[year][labelType] : ''
                      }
                    />
                  ))}
                </React.Fragment>
              )
            );
          })}
      </div>
    </>
  );
}
