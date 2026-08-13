import Link from "next/link";
import { Shield, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center px-6">
        {/* Terminal-style 404 */}
        <div className="terminal-card max-w-md mx-auto mb-8">
          <div className="terminal-header">
            <span className="terminal-dot terminal-dot--red" />
            <span className="terminal-dot terminal-dot--yellow" />
            <span className="terminal-dot terminal-dot--green" />
            <span className="text-xs text-gray-400 ml-2 font-mono">
              error — not-found
            </span>
          </div>
          <div className="terminal-body text-left">
            <p>
              <span className="terminal-prompt">$ </span>
              find / -name &quot;requested-page&quot;
            </p>
            <p className="mt-2 text-red-400">
              Error: No matching files found
            </p>
            <p className="text-gray-500 text-xs mt-1">
              HTTP 404 — The page you&apos;re looking for doesn&apos;t exist.
            </p>
            <p className="mt-3">
              <span className="terminal-prompt">$ </span>
              <span className="terminal-cursor" aria-hidden="true" />
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <Shield size={24} className="text-accent" />
          <span className="text-6xl font-black text-foreground">404</span>
        </div>
        <h1 className="heading-3 text-foreground mb-3">Page Not Found</h1>
        <p className="text-body mb-8 max-w-md mx-auto">
          The page you&apos;re looking for has been moved, deleted, or never
          existed. Let&apos;s get you back on track.
        </p>
        <Link href="/" className="btn-primary">
          <Home size={16} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
