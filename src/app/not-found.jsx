import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileQuestion, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-6 shadow-enterprise-md">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
          <FileQuestion className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">ERROR 404</span>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
            Resource Not Found
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            The invoice, page, or document you requested does not exist or has been moved.
          </p>
        </div>

        <Link href="/">
          <Button className="w-full">
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Return to Dashboard
          </Button>
        </Link>
      </Card>
    </div>
  );
}
