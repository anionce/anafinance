// Demo replacement for services/auth.ts: a fictional signed-in user, no Google login.
import type { User } from "firebase/auth";

const DEMO_USER = {
    uid: "demo",
    displayName: "Demo",
    email: "demo@example.com",
    photoURL: null,
} as unknown as User;

export const watchAuthState = (callback: (user: User | null) => void): (() => void) => {
    queueMicrotask(() => callback(DEMO_USER));
    return () => {};
};

export const signInWithGoogle = async (): Promise<void> => {};

// Signing out of the demo just starts it again with fresh data.
export const signOutUser = async (): Promise<void> => {
    window.location.reload();
};
