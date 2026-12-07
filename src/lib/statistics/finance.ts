import municipalityFinancialData from '@/data/statistics/finance-data.json';
import { MunicipalityFinancialData } from '@/types/statistics/finance';

const financialData = municipalityFinancialData as MunicipalityFinancialData;

export const annualFinancialData = financialData['annual'];
