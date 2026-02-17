import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lifting Diary Course",
  description: "Track your lifting progress",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <header className="fixed top-0 left-0 right-0 z-50 border-b-2 border-[#1a1a1a] bg-[#0a0a0a] backdrop-blur-sm">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
              <a
                href="/"
                className="font-black text-2xl uppercase tracking-tighter text-white transition-colors hover:text-[#c4f542]"
                style={{
                  fontFamily: 'Impact, Haettenschweiler, "Franklin Gothic Bold", sans-serif'
                }}
              >
                LIFT<span className="text-[#c4f542]">LOG</span>
              </a>
              <div className="flex items-center gap-4">
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="px-4 py-2 font-bold text-sm uppercase tracking-wider text-[#888] transition-colors hover:text-[#c4f542]">
                      Sign In
                    </button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <button className="border-2 border-[#c4f542] bg-[#c4f542] px-4 py-2 font-bold text-sm text-black uppercase tracking-wider transition-all hover:bg-black hover:text-[#c4f542]">
                      Sign Up
                    </button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <a
                    href="/dashboard"
                    className="px-4 py-2 font-bold text-sm uppercase tracking-wider text-[#888] transition-colors hover:text-[#c4f542]"
                  >
                    Dashboard
                  </a>
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "w-9 h-9 border-2 border-[#333] hover:border-[#c4f542] transition-colors"
                      }
                    }}
                  />
                </SignedIn>
              </div>
            </div>
          </header>
          <div className="pt-16">{children}</div>
        </body>
      </html>
    </ClerkProvider>
  );
}
