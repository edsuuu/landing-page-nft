import type { ReactNode } from 'react';
import { useReveal } from '../useReveal';

export function SectionTitle({ children }: { children: ReactNode }) {
  const ref = useReveal<HTMLHeadingElement>();

  return (
    <h2 ref={ref} className="reveal relative isolate py-4 pl-5 font-display text-title font-semibold text-balance">
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-0 -z-10 size-20 -translate-y-1/2 rounded-full bg-linear-to-b from-violet to-orchid md:size-24"
      />
      {children}
    </h2>
  );
}
