import { DEFAULT_SETTINGS, type Settings } from "../types/Settings";
import { DEFAULT_CATEGORIES } from "../types/Category";
import { FEATURED_GOAL_ID, type Goal } from "../types/Goal";
import type { Transaction } from "../types/Transaction";

// Fictional data for the public demo. Nothing here belongs to a real person.

const MERCHANTS: { description: string; category: string; min: number; max: number; perMonth: number }[] = [
    { description: "MERCADONA BARCELONA", category: "supermercado", min: 28, max: 85, perMonth: 5 },
    { description: "BONPREU ESCLAT", category: "supermercado", min: 12, max: 40, perMonth: 3 },
    { description: "CAFETERIA EL RACO", category: "cafeterias", min: 3, max: 9, perMonth: 4 },
    { description: "RESTAURANTE LA BOQUERIA", category: "cafeterias", min: 22, max: 48, perMonth: 1 },
    { description: "GLOVO PEDIDO", category: "cafeterias", min: 14, max: 26, perMonth: 1 },
    { description: "LIBRERIA LA CENTRAL", category: "libros", min: 12, max: 24, perMonth: 1 },
    { description: "FARMACIA GRACIA", category: "salud", min: 6, max: 22, perMonth: 1 },
    { description: "GIMNASIO DIR", category: "wellness", min: 42, max: 42, perMonth: 1 },
    { description: "ZARA BARCELONA", category: "ropa", min: 19, max: 45, perMonth: 1 },
    { description: "IKEA HOSPITALET", category: "casa", min: 15, max: 60, perMonth: 1 },
    { description: "NETFLIX.COM", category: "servicios_online", min: 13.99, max: 13.99, perMonth: 1 },
    { description: "SPOTIFY", category: "servicios_online", min: 10.99, max: 10.99, perMonth: 1 },
    { description: "FNAC TRIANGLE", category: "regalos", min: 25, max: 55, perMonth: 1 },
    { description: "TEATRE GOYA ENTRADAS", category: "espectaculos", min: 18, max: 36, perMonth: 1 },
];

// Small deterministic PRNG so every visitor sees the same demo.
const random = (() => {
    let seed = 20260101;
    return () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    };
})();

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const round = (n: number) => Math.round(n * 100) / 100;

const buildTransactions = (today: Date): Transaction[] => {
    const transactions: Transaction[] = [];
    let id = 0;
    const push = (date: Date, description: string, amount: number, category: string) =>
        transactions.push({ id: `demo_${++id}`, date: iso(date), description, amount: round(amount), category });

    for (let offset = 3; offset >= 0; offset--) {
        const year = today.getFullYear();
        const month = today.getMonth() - offset;
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const lastDay = offset === 0 ? today.getDate() : daysInMonth;
        const day = (d: number) => new Date(year, month, Math.min(d, lastDay));

        if (lastDay >= 1) push(day(1), "NOMINA ESTUDIO CREATIVO SL", 2300, "nomina");
        if (lastDay >= 2) push(day(2), "TRASPASO A CUENTA AHORRO", -200, "transferencia");

        for (const merchant of MERCHANTS) {
            for (let i = 0; i < merchant.perMonth; i++) {
                const d = 1 + Math.floor(random() * daysInMonth);
                if (d > lastDay) continue;
                const amount = merchant.min + random() * (merchant.max - merchant.min);
                push(day(d), merchant.description, -amount, merchant.category);
            }
        }
    }

    return transactions;
};

export const DEMO_GOALS: Goal[] = [
    { id: FEATURED_GOAL_ID, name: "Colchón de emergencia", targetAmount: 6000, currentAmount: 3850 },
    { id: "demo_viaje", name: "Viaje a Lisboa", targetAmount: 1200, currentAmount: 480 },
];

export const DEMO_SETTINGS: Settings = {
    ...DEFAULT_SETTINGS,
    estimatedIncome: 2300,
    savingsTarget: 200,
    categoryBudgets: {
        ...DEFAULT_SETTINGS.categoryBudgets,
        supermercado: { amount: 380, period: "monthly" },
        cafeterias: { amount: 120, period: "monthly" },
    },
    categories: [...DEFAULT_CATEGORIES, { value: "nomina", label: "💼 Nómina", incomeOnly: true, customLabel: true }],
    categorizationRules: [
        { id: "demo_rule_1", keyword: "traspaso a cuenta ahorro", category: "transferencia", goalId: FEATURED_GOAL_ID },
        { id: "demo_rule_2", keyword: "nomina", category: "nomina" },
    ],
    featuredGoalId: FEATURED_GOAL_ID,
    onboardingComplete: true,
};

export const demoTransactions = (today = new Date()) => buildTransactions(today);
