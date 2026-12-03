import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Agriquant Kenya | Kilimo Hub Intelligence",
  description:
    "Editorial agricultural market intelligence for Kenya — live KAMIS wholesale & retail prices, Open-Meteo soil telemetry, spatial arbitrage, and dispatch profit modeling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="golden-hour"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <script
          src="https://melch-ai-os.vercel.app/melch-lead-widget.js"
          data-source="agriquant-kenya"
          data-endpoint="https://melch-ai-os.vercel.app/api/leads"
          data-title="Agriquant Kenya Market Alerts"
          data-subtitle="Get KAMIS price alerts, weather signals & early pilot access."
          data-button="Get Alerts"
          defer
        />
      </body>
    </html>
  );
}
