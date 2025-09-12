'use client';

import { ReactNode, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Sidebar from './Sidebar';
import { cn } from '@/lib/utils';
import { NutriVedaIcon } from '@/components/ui/NutriVedaLogo';

interface DashboardLayoutProps {
  children: ReactNode;
  className?: string;
  rightSidebar?: ReactNode;
  showRightSidebar?: boolean;
}

export function DashboardLayout({
  children,
  className,
  rightSidebar,
  showRightSidebar = false
}: DashboardLayoutProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background-secondary flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-text-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className={cn(
        "flex-1 flex flex-col min-h-screen",
        // Desktop: account for sidebar width
        showRightSidebar ? "md:max-w-[calc(100%-16rem-20rem)]" : "md:max-w-[calc(100%-16rem)]",
        // Mobile: full width
        "w-full md:w-auto"
      )}>
        {/* Header Bar */}
        <header className="bg-white border-b border-slate-200 px-4 md:px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* Mobile logo */}
              <div className="md:hidden">
                <NutriVedaIcon size={32} />
              </div>

              <h2 className="text-lg font-semibold text-slate-900 hidden md:block">
                {/* Page title will be set by individual pages */}
              </h2>
            </div>

            <div className="flex items-center space-x-4">
              {/* Quick actions or notifications can go here */}
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-600 text-sm">🔔</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className={cn(
          "flex-1 overflow-auto p-4 md:p-6",
          className
        )}>
          {children}
        </main>
      </div>

      {/* Right Sidebar (Optional) */}
      {showRightSidebar && rightSidebar && (
        <div className="w-80 bg-white border-l border-slate-200 flex-shrink-0 hidden lg:block">
          {rightSidebar}
        </div>
      )}

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Mobile Sidebar */}
          <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg">
            <Sidebar />
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardLayout;
