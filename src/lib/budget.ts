import type { BudgetItem } from "../types";

export const totalBudget = (items: BudgetItem[]): number =>
  items.reduce((sum, item) => sum + item.amount, 0);

export const remainingBudget = (items: BudgetItem[], target: number): number =>
  target - totalBudget(items);

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatUsd = (amount: number): string => usd.format(amount);

export const parseAmount = (raw: string): number | null => {
  const value = Number(raw.replace(/[$,\s]/g, ""));
  if (!Number.isFinite(value) || value < 0) return null;
  return Math.round(value);
};
