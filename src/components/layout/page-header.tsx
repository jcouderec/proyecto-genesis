import type * as React from 'react';

import { cn } from '@/lib/utils';

/**
 * Standard page heading block. Keeps the `h1` / description pairing and its
 * spacing consistent across routes.
 *
 * Renders a plain `div` rather than a `header`: a `header` element here would
 * expose a second `banner` landmark alongside the site header, which is
 * invalid and makes landmark navigation ambiguous for screen readers.
 */
function PageHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="page-header"
      className={cn('flex flex-col gap-2', className)}
      {...props}
    />
  );
}

function PageHeaderHeading({
  className,
  ...props
}: React.ComponentProps<'h1'>) {
  return (
    <h1
      data-slot="page-header-heading"
      className={cn(
        'text-3xl font-semibold tracking-tight text-balance sm:text-4xl',
        className,
      )}
      {...props}
    />
  );
}

function PageHeaderDescription({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="page-header-description"
      className={cn('max-w-2xl text-pretty text-muted-foreground', className)}
      {...props}
    />
  );
}

export { PageHeader, PageHeaderDescription, PageHeaderHeading };
