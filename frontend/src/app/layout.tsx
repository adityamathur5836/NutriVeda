import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";

export const metadata: Metadata = {
  title: "NutriVeda - Digital Ayurvedic Diet Charting Platform",
  description: "A comprehensive platform combining modern nutrition science with traditional Ayurvedic principles for personalized diet planning.",
  keywords: ["ayurveda", "nutrition", "diet", "health", "wellness", "dosha"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
