// Text link to another site: accent underline draws in on hover, small arrow, new tab.
export default function ExternalLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/link inline-flex min-h-6 items-center gap-1 hover:text-text transition-colors ${className}`}
    >
      <span className="link-underline">{children}</span>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3 h-3 shrink-0 opacity-60 transition-transform group-hover/link:-translate-y-px group-hover/link:translate-x-px group-hover/link:text-accent group-hover/link:opacity-100">
        <path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
