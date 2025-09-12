import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { ToastProvider } from "@/components/ui/Toast";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import ErrorHandler from "@/components/ErrorHandler";

export const metadata: Metadata = {
  title: "NutriVeda - Professional Medical Dashboard",
  description: "A comprehensive platform for Ayurvedic practitioners combining modern nutrition science with traditional Ayurvedic principles for personalized patient care.",
  keywords: ["ayurveda", "nutrition", "diet", "health", "wellness", "dosha", "medical", "doctor", "practitioner"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50">
        <ErrorBoundary>
          <ToastProvider>
            <AuthProvider>
              <ErrorHandler />
              {children}
            </AuthProvider>
          </ToastProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
