// Demo replacement for services/storage.ts: same API, in memory, seeded with fictional data.
// Swapped in by the demo plugin in vite.config.ts (`--mode demo`). Resets on every page load.
import type { Transaction } from "../types/Transaction";
import type { Goal } from "../types/Goal";
import type { Settings } from "../types/Settings";
import { findNewTransactions } from "../services/transactionMatching";
import { DEMO_GOALS, DEMO_SETTINGS, demoTransactions } from "./seed";

let transactions = new Map(demoTransactions().map((t) => [t.id, t]));
let goals = new Map(DEMO_GOALS.map((g) => [g.id, { ...g }]));
let settings: Settings = structuredClone(DEMO_SETTINGS);

export const resetDemoData = () => {
    transactions = new Map(demoTransactions().map((t) => [t.id, t]));
    goals = new Map(DEMO_GOALS.map((g) => [g.id, { ...g }]));
    settings = structuredClone(DEMO_SETTINGS);
};

const patch = (id: string, change: Partial<Transaction>) => {
    const current = transactions.get(id);
    if (current) transactions.set(id, { ...current, ...change });
};

export const loadTransactions = async (): Promise<Transaction[]> => [...transactions.values()];

export const saveTransaction = async (t: Transaction): Promise<void> => {
    transactions.set(t.id, t);
};

export const mergeTransactions = async (
    existing: Transaction[],
    incoming: Transaction[],
): Promise<{ merged: Transaction[]; added: Transaction[] }> => {
    const added = findNewTransactions(existing, incoming);
    for (const t of added) transactions.set(t.id, t);
    return { merged: [...existing, ...added], added };
};

export const deleteTransaction = async (id: string): Promise<void> => {
    transactions.delete(id);
};

export const deleteTransactions = async (ids: string[]): Promise<void> => {
    for (const id of ids) transactions.delete(id);
};

export const updateTransactionCategory = async (id: string, category: string): Promise<void> => patch(id, { category });

export const updateTransactionNotes = async (id: string, notes: string): Promise<void> => patch(id, { notes });

export const loadSettings = async (): Promise<Settings> => structuredClone(settings);

export const saveSettings = async (change: Partial<Settings>): Promise<void> => {
    settings = { ...settings, ...structuredClone(change) };
};

export const loadGoals = async (): Promise<Goal[]> => [...goals.values()].map((g) => ({ ...g }));

export const saveGoal = async (goal: Goal): Promise<void> => {
    goals.set(goal.id, { ...goal });
};

export const deleteGoal = async (id: string): Promise<void> => {
    goals.delete(id);
};
