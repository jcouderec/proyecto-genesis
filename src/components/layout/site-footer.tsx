import { Container } from '@/components/layout/container';
import { siteConfig } from '@/config/site';

/**
 * Global site footer.
 */
function SiteFooter() {
  return (
    <footer className="border-t">
      <Container className="flex h-14 items-center text-sm text-muted-foreground">
        <p>{siteConfig.name}</p>
      </Container>
    </footer>
  );
}

export { SiteFooter };
