"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error server-side only — never expose to user
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center px-6">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-error/10 mx-auto mb-6">
          <AlertTriangle size={32} className="text-error" />
        </div>
        <h1 className="heading-3 text-foreground mb-3">Something went wrong</h1>
        <p className="text-body mb-8 max-w-md mx-auto">
          An unexpected error occurred. Please try again. If the problem
          persists, contact support.
        </p>
        <button onClick={reset} className="btn-primary">
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    </main>
  );
}
