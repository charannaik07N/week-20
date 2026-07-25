'use client';

import React from 'react';
import { useUIStore } from '@/store/use-ui-store';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ToastContainer() {
  const toasts = useUIStore((state) => state.toasts);
  const removeToast = useUIStore((state) => state.removeToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2.5 max-w-sm w-full">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />,
          danger: <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0" />,
          warning: <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />,
          info: <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />,
        };

        return (
          <div
            key={toast.id}
            className={cn(
              "flex items-start p-4 rounded-[12px] border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-lg text-slate-900 dark:text-slate-100 space-x-3 transition-all animate-in slide-in-from-bottom-5 duration-200"
            )}
          >
            {icons[toast.type] || icons.info}
            <div className="flex-1 text-xs">
              <p className="font-semibold text-sm">{toast.title}</p>
              {toast.description && (
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
