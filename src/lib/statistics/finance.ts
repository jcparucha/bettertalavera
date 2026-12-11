import municipalityFinancialData from '@/data/statistics/finance-data.json';
import {
  FinancialYears,
  MunicipalityFinancialData,
} from '@/types/statistics/finance';

const financialData = municipalityFinancialData as MunicipalityFinancialData;

export const annualFinancialData = financialData['annual'];

export const financialYears = Object.keys(
  annualFinancialData
) as FinancialYears[];
