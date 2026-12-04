import Container from '@/components/Container';

// A page section: hairline on top, small label heading, content in the shared column.
export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-border">
      <Container className="py-16">
        <h2 id={`${id}-heading`} className="mb-10 text-sm font-medium uppercase tracking-[0.08em] text-text-muted">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
