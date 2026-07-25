'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertOctagon, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error('Unhandled Application Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-6 shadow-enterprise-md">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
          <AlertOctagon className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
            Unexpected System Error
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            An isolated exception occurred. The incident has been recorded in audit logs.
          </p>
        </div>

        <div className="flex flex-col space-y-2.5">
          <Button onClick={() => reset()} className="w-full">
            <RefreshCw className="mr-1.5 h-4 w-4" />
            Reload & Retry Operation
          </Button>
          <Link href="/">
            <Button variant="outline" className="w-full">
              <Home className="mr-1.5 h-4 w-4" />
              Return to Dashboard
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
