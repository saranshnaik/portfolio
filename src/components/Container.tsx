// The single content column used by the nav, every section and the footer,
// so all edges line up: 720px of content plus 24px gutters.
export default function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`max-w-3xl mx-auto px-6 ${className}`}>{children}</div>;
}
