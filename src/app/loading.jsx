import React from 'react';

export default function GlobalLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#090d16]">
      <div className="flex flex-col items-center space-y-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Loading VaultPay Financial Core...</p>
      </div>
    </div>
  );
}
