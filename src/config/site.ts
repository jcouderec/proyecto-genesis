/**
 * Static, non-secret site metadata.
 *
 * Safe to import from both server and client components.
 */
export const siteConfig = {
  name: 'Proyecto Génesis',
  description:
    'Production foundation for Proyecto Génesis. Feature work is pending.',
  navigation: [
    { title: 'Home', href: '/' },
    { title: 'Chat', href: '/chat' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
