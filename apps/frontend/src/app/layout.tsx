import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import QueryProvider from "@/components/QueryProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)",  color: "#0f172a" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Vardhman Online Services ERP",
    template: "%s | Vardhman ERP",
  },
  description:
    "Enterprise Resource Planning for Vardhman Online Services — CSC, Kiosk, Government Services & Digital Service Center.",
  manifest: "/manifest.json",
  applicationName: "Vardhman ERP",
  keywords: ["CSC", "ERP", "government services", "kiosk", "PAN card", "Aadhaar", "Vardhman"],
  authors: [{ name: "Vardhman Online Services" }],
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Vardhman ERP",
  },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: "Vardhman Online Services ERP",
    title: "Vardhman Online Services ERP",
    description: "Enterprise Resource Planning for Vardhman Online Services.",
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
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ProtectedRoute>
              {children}
            </ProtectedRoute>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
