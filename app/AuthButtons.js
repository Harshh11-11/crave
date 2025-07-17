"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButtons() {
    const { data: session, status } = useSession();

    if (status === "loading") return null;

    if (session) {
        return (
            <div className="flex items-center gap-4">
                <span className="text-white">Welcome, {session.user.name}!</span>
                <button
                    onClick={() => signOut()}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
                >
                    Sign out
                </button>
            </div>
        );
    }
    return (
        <button
            onClick={() => signIn("google")}
            className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
        >
            Sign in with Google
        </button>
    );
} 