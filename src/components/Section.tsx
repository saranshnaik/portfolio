import Container from '@/components/Container';

// A page section: hairline on top, a small accent index ("01") and a serif title.
export default function Section({ id, index, title, children }: { id: string; index: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-border">
      <Container className="py-16 sm:py-20">
        <div className="mb-10 flex items-baseline gap-4">
          <span aria-hidden="true" className="font-mono text-[13px] text-accent">
            {index}
          </span>
          <h2 id={`${id}-heading`} className="font-serif text-3xl tracking-tight text-text">
            {title}
          </h2>
        </div>
        {children}
      </Container>
    </section>
  );
}
