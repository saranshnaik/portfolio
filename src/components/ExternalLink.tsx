// Text link to another site: underline on hover, small arrow, opens in a new tab.
export default function ExternalLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-6 items-center gap-1 underline-offset-4 decoration-text-muted/50 hover:underline hover:text-accent transition-colors ${className}`}
    >
      {children}
      <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3 h-3 shrink-0 opacity-60">
        <path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
