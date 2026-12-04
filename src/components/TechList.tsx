// Tech stack as quiet mono text ("Python · FastAPI · Next.js") instead of pills.
export default function TechList({ items, className = '' }: { items: string[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <p className={`font-mono text-[13px] leading-6 text-text-muted ${className}`}>
      <span className="sr-only">Built with: </span>
      {items.join(' · ')}
    </p>
  );
}
