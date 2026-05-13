import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { JwtAuthProvider } from "@/lib/auth/jwt-auth-provider";

import "./globals.css";
import { UserProvider } from "@/components/providers/user-provider";
import { UsersProvider } from "@/components/providers/users-provider";
import { FacilitiesProvider } from "@/components/providers/facilities-provider";
import { BookingsProvider } from "@/components/providers/bookings-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || "Permata Senayan App Admin Panel",
  description: "Admin panel dashboard for Permata Senayan App",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <QueryProvider>
            <JwtAuthProvider>
              <UserProvider>
                <UsersProvider>
                  <FacilitiesProvider>
                    <BookingsProvider>
                      {children}
                    </BookingsProvider>
                  </FacilitiesProvider>
                </UsersProvider>
              </UserProvider>
            </JwtAuthProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
