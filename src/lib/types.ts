export type TransactionType = "deposit" | "withdrawal" | "bonus" | "invest" | "profit";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: string;
  description: string;
  status: "completed" | "pending" | "failed";
}

export interface BalanceState {
  available: number;
  inWork: number;
  earned: number;
}

export interface InvestmentPlan {
  id: string;
  name: string;
  dailyPercent: number;
  minAmount: number;
  maxAmount: number;
  durationDays: number;
  progress: number; // 0-100
  color: string;
}

export interface ReferralLevel {
  level: number;
  name: string;
  rewardPercent: number;
  requiredReferrals: number;
  unlocked: boolean;
}

export interface ReferralUser {
  id: string;
  name: string;
  level: number;
  joinedAt: string;
  totalDeposits: number;
  children?: ReferralUser[];
}
