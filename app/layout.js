"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Pacifico } from "next/font/google";
import { CartProvider } from "./CartContext";
import AuthButtons from "./AuthButtons";
import { SessionProvider } from "next-auth/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pacifico",
});

// Removed metadata export due to 'use client' conflict

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased`}
      >
        {/* Animated red light background */}
        <div
          aria-hidden
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{
            background: "radial-gradient(circle at 20% 40%, rgba(239,68,68,0.25) 0, transparent 60%), radial-gradient(circle at 80% 70%, rgba(239,68,68,0.18) 0, transparent 60%)",
            filter: "blur(60px)",
            animation: "move-bg 8s linear infinite alternate"
          }}
        />
        <SessionProvider>
          <CartProvider>
            <div className="w-full flex justify-end items-center px-6 py-4">
              <AuthButtons />
            </div>
            {children}
          </CartProvider>
        </SessionProvider>
        <style jsx global>{`
          @keyframes move-bg {
            0% {
              background-position: 0% 0%, 100% 100%;
            }
            100% {
              background-position: 100% 100%, 0% 0%;
            }
          }
        `}</style>
      </body>
    </html>
  );
}
