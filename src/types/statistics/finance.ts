export type OverviewLabels = 'income' | 'expenditure' | 'netIncome';

export type OverviewLabelStructure = Record<OverviewLabels, string>;

export type IncomeLabels = [
  'local',
  'national',
  'nta', // National Tax Allocation
  'business_tax',
  'rpt', // Real Property Tax
  'service_charges',
  'grants_aids',
  'regulatory_fees',
  'other_local_ext',
  'econ_enterprises', // Economic Enterprises
][number];

export type IncomeLabelStructure = Record<IncomeLabels, string>;

export type FinanceSubsection =
  'overview' | 'income' | 'spending' | 'otherCashFlow' | 'quarterly';

export type FinancialYears = '2024' | '2025';

export type FinancialStatus = 'Final' | 'Preliminary';

type FinancialQuarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';

interface FinancialHeadline {
  total_operating_income: number;
  total_operating_expenditures: number;
  operating_surplus: number;
  total_cash_inflows: number;
  total_cash_outflows: number;
  net_cash_change: number;
  ending_cash_balance: number;
}

type IncomeGroup = 'Local' | 'External' | 'Mixed';
type IncomeId =
  | 'nta'
  | 'business_tax'
  | 'rpt'
  | 'regulatory_fees'
  | 'econ_enterprises'
  | 'grants_aids'
  | 'service_charges'
  | 'other_local_ext';

interface IncomeBreakdown {
  id: IncomeId;
  label: string;
  group: IncomeGroup;
  amount: number;
  share_pct: number;
}

export interface DependencyARI {
  annual_regular_income: number;
  nta_dependency_pct: number;
  local_revenue_dependency_pct: number;
  other_national_shares_pct: number;
}

export interface IncomeSources {
  external_total: number;
  local_total: number;
  breakdown: IncomeBreakdown[];
  dependency_ari: DependencyARI;
}

type SectorId =
  'social_services' | 'general_public' | 'economic_services' | 'debt_interest';
type SocialServiceId =
  'social_welfare' | 'health' | 'education' | 'labor' | 'housing';

interface ExpendituresBySector {
  id: SectorId;
  label: string;
  amount: number;
  share_pct: number;
}

interface SocialServicesBreakdown {
  id: SocialServiceId;
  label: string;
  amount: number;
}

interface Expenditures {
  operating_total: number;
  by_sector: ExpendituresBySector[];
  social_services_breakdown: SocialServicesBreakdown[];
}

interface CapitalAndDebt {
  new_loans_borrowed: number;
  capital_projects_capex: number;
  loan_principal_paid: number;
  loan_interest_paid: number;
  total_debt_service: number;
}

interface CashReconciliation {
  beginning_cash: number;
  operating_surplus: number;
  plus_new_loans: number;
  less_capital_projects: number;
  less_loan_principal: number;
  net_increase_in_funds: number;
  fund_cash_available: number;
  less_prior_year_payables: number;
  less_continuing_appropriations: number;
  ending_cash_balance: number;
}

export interface YearlyFinancialData {
  fiscal_year: FinancialYears;
  status: FinancialStatus;
  headline: FinancialHeadline;
  income_sources: IncomeSources;
  expenditures: Expenditures;
  capital_and_debt: CapitalAndDebt;
  cash_reconciliation: CashReconciliation;
}

export type AnnualFinancialData = Partial<
  Record<FinancialYears, YearlyFinancialData>
>;

interface CommonQuartlyData {
  income: number;
  expenditure: number;
  capex: number;
  loans: number;
}

// Year-to-Date
interface QuarterlyYTDData extends CommonQuartlyData {
  local_income: number;
  nta: number; // national_tax_allotment
  ending_cash: number;
}

export type QuarterlyFinancialData = {
  quarter: FinancialQuarter;
  label: string;
} & {
  [Year in FinancialYears as `${Year}_ytd`]: QuarterlyYTDData;
} & {
  [Year in FinancialYears as `${Year}_standalone`]: CommonQuartlyData;
};

export interface MunicipalityFinancialData {
  annual: AnnualFinancialData;
  quarterly: QuarterlyFinancialData[];
}
