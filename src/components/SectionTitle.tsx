// src/components/SectionTitle.tsx
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionTitleProps {
  children: ReactNode;
  className?: string;
  subtitle?: string;
}

export default function SectionTitle({ children, className, subtitle }: SectionTitleProps) {
  return (
    <div className={cn('mb-8 md:mb-12 text-center', className)}>
      <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-2 text-lg text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
