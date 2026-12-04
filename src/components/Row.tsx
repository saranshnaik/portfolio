// The shared two-column grid: a fixed 10rem label column (dates, group names) and the content.
// Every section that has a label uses it, so labels and content line up down the page.
// On phones the label sits above the content.
export default function Row({ label, children, as: Tag = 'div' }: { label?: React.ReactNode; children: React.ReactNode; as?: 'div' | 'li' }) {
  return (
    <Tag className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <div className="font-mono text-[13px] leading-6 text-text-muted">{label}</div>
      <div className="min-w-0">{children}</div>
    </Tag>
  );
}
