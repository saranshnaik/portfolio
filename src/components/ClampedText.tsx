"use client";

import { useEffect, useId, useRef, useState } from 'react';

// Clamps text to 3 lines and shows a "Read more" toggle only when the text actually overflows.
export default function ClampedText({ text, className = '', wrapperClassName = '' }: { text: string; className?: string; wrapperClassName?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (!expanded) setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded]);

  return (
    <div className={wrapperClassName}>
      <p id={id} ref={ref} className={`${className} ${expanded ? '' : 'line-clamp-3'}`}>
        {text}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded(!expanded)}
          className="mt-1 py-1 text-sm text-text hover:text-accent underline underline-offset-4 decoration-border hover:decoration-accent transition-colors"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  );
}
