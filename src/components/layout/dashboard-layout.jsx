'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from './sidebar';
import { TopNav } from './top-nav';
import { ToastContainer } from '@/components/ui/toast';
import { useUIStore } from '@/store/use-ui-store';
import { WifiOff } from 'lucide-react';

export function DashboardLayout({ children }) {
  const [isOffline, setIsOffline] = useState(false);
  const setTheme = useUIStore((state) => state.setTheme);

  useEffect(() => {
    // Restore theme preference
    const savedTheme = localStorage.getItem('vaultpay_theme') || 'light';
    setTheme(savedTheme);

    // Online / Offline Detection
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setTheme]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Offline Alert Banner */}
      {isOffline && (
        <div className="bg-amber-600 text-white text-xs font-semibold px-4 py-2 flex items-center justify-center space-x-2 z-50 sticky top-0">
          <WifiOff className="h-4 w-4 animate-bounce" />
          <span>You are currently working offline. System will sync changes when connection is restored.</span>
        </div>
      )}

      <Sidebar />
      
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <TopNav />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
