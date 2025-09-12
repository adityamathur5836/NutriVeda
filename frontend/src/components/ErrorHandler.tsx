'use client';

import { useEffect } from 'react';
import { setupGlobalErrorHandling, logError } from '@/lib/errorHandler';
import { initializePerformanceMonitoring } from '@/lib/performance';
import { useToast } from '@/components/ui/Toast';

export default function ErrorHandler() {
  const { addToast } = useToast();

  useEffect(() => {
    // Set up global error handling
    setupGlobalErrorHandling();

    // Initialize performance monitoring
    initializePerformanceMonitoring();

    // Handle online/offline status
    const handleOnline = () => {
      addToast({
        type: 'success',
        title: 'Connection Restored',
        message: 'You are back online!'
      });
    };

    const handleOffline = () => {
      addToast({
        type: 'warning',
        title: 'Connection Lost',
        message: 'You are currently offline. Some features may not work.'
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check initial online status
    if (!navigator.onLine) {
      addToast({
        type: 'warning',
        title: 'Offline',
        message: 'You are currently offline. Some features may not work.'
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [addToast]);

  return null; // This component doesn't render anything
}
