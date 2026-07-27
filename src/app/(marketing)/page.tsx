import Link from 'next/link';

import { Container } from '@/components/layout/container';
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { siteConfig } from '@/config/site';

const foundation = [
  {
    title: 'Framework',
    description: 'Next.js 15 App Router, React 19, TypeScript in strict mode.',
  },
  {
    title: 'Interface',
    description: 'Tailwind CSS v4 with shadcn/ui primitives owned in-repo.',
  },
  {
    title: 'Quality gates',
    description:
      'ESLint, Prettier, and type-checking wired to a single command.',
  },
];

export default function HomePage() {
  return (
    <Container className="flex flex-col gap-12 py-16">
      <PageHeader>
        <PageHeaderHeading>{siteConfig.name}</PageHeaderHeading>
        <PageHeaderDescription>
          The project foundation is in place. Application features have not been
          built yet.
        </PageHeaderDescription>
        <div className="mt-2 flex gap-3">
          <Button asChild>
            <Link href="/chat">Go to Chat</Link>
          </Button>
        </div>
      </PageHeader>

      <section
        aria-labelledby="foundation-heading"
        className="flex flex-col gap-4"
      >
        <h2
          id="foundation-heading"
          className="text-sm font-medium tracking-wide text-muted-foreground uppercase"
        >
          What is configured
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {foundation.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </Container>
  );
}
