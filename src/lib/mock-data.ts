import type { Transaction, InvestmentPlan, ReferralLevel, ReferralUser } from "./types";

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "1", type: "profit", amount: 125.5, date: "2025-02-07T10:30:00", description: "Доход по плану VIP", status: "completed" },
  { id: "2", type: "deposit", amount: 5000, date: "2025-02-06T14:22:00", description: "Пополнение картой", status: "completed" },
  { id: "3", type: "bonus", amount: 150, date: "2025-02-06T09:15:00", description: "Реферальный бонус", status: "completed" },
  { id: "4", type: "invest", amount: -3000, date: "2025-02-05T18:00:00", description: "Инвестиция в СТАРТ", status: "completed" },
  { id: "5", type: "withdrawal", amount: -2000, date: "2025-02-05T12:00:00", description: "Вывод на карту", status: "completed" },
  { id: "6", type: "profit", amount: 85.2, date: "2025-02-05T00:00:00", description: "Ежедневный доход", status: "completed" },
  { id: "7", type: "deposit", amount: 10000, date: "2025-02-04T16:45:00", description: "Пополнение USDT", status: "completed" },
  { id: "8", type: "bonus", amount: 50, date: "2025-02-04T10:00:00", description: "Бонус за вход", status: "completed" },
];

export const MOCK_INVESTMENT_PLANS: InvestmentPlan[] = [
  { id: "start", name: "СТАРТ", dailyPercent: 1, minAmount: 1000, maxAmount: 50000, durationDays: 30, progress: 45, color: "#2dd4bf" },
  { id: "pro", name: "PRO", dailyPercent: 2.5, minAmount: 50000, maxAmount: 200000, durationDays: 60, progress: 12, color: "#00d4ff" },
  { id: "vip", name: "VIP", dailyPercent: 5, minAmount: 200000, maxAmount: 1000000, durationDays: 90, progress: 78, color: "#b366ff" },
  { id: "elite", name: "ELITE", dailyPercent: 7, minAmount: 1000000, maxAmount: 10000000, durationDays: 120, progress: 0, color: "#ff6b6b" },
];

export const MOCK_REFERRAL_LEVELS: ReferralLevel[] = [
  { level: 1, name: "Новичок", rewardPercent: 5, requiredReferrals: 0, unlocked: true },
  { level: 2, name: "Партнёр", rewardPercent: 7, requiredReferrals: 5, unlocked: true },
  { level: 3, name: "Эксперт", rewardPercent: 10, requiredReferrals: 20, unlocked: false },
  { level: 4, name: "Мастер", rewardPercent: 12, requiredReferrals: 50, unlocked: false },
  { level: 5, name: "Легенда", rewardPercent: 15, requiredReferrals: 100, unlocked: false },
];

export const MOCK_REFERRAL_TREE: ReferralUser[] = [
  {
    id: "r1",
    name: "Алексей К.",
    level: 2,
    joinedAt: "2025-02-01",
    totalDeposits: 45000,
    children: [
      { id: "r2", name: "Мария С.", level: 1, joinedAt: "2025-02-03", totalDeposits: 15000, children: [] },
      { id: "r3", name: "Дмитрий В.", level: 1, joinedAt: "2025-02-05", totalDeposits: 8000, children: [] },
    ],
  },
  {
    id: "r4",
    name: "Елена П.",
    level: 1,
    joinedAt: "2025-02-06",
    totalDeposits: 25000,
    children: [],
  },
];

export const MOCK_CHART_DATA = [
  { date: "01.02", value: 1200 },
  { date: "02.02", value: 1450 },
  { date: "03.02", value: 1320 },
  { date: "04.02", value: 2100 },
  { date: "05.02", value: 2450 },
  { date: "06.02", value: 2800 },
  { date: "07.02", value: 3125 },
];
