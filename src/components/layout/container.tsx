import type * as React from 'react';

import { cn } from '@/lib/utils';

/**
 * Constrains content to the page's reading width and owns the horizontal
 * gutter. Centralised so page width is changed in one place rather than
 * being re-declared per route.
 */
function Container({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="container"
      className={cn('mx-auto w-full max-w-5xl px-4 sm:px-6', className)}
      {...props}
    />
  );
}

export { Container };
