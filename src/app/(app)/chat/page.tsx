import type { Metadata } from 'next';

import { Container } from '@/components/layout/container';
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/layout/page-header';

export const metadata: Metadata = {
  title: 'Chat',
};

/**
 * Chat route placeholder.
 *
 * Intentionally empty. This page reserves the route and nothing more —
 * there is no message state, no input handling, and no model access here.
 * Conversation behaviour belongs in `src/features/chat` once the Genesis
 * orchestration layer is specified.
 */
export default function ChatPage() {
  return (
    <Container className="flex flex-col gap-8 py-16">
      <PageHeader>
        <PageHeaderHeading>Chat</PageHeaderHeading>
        <PageHeaderDescription>
          This route is reserved. No chat functionality has been implemented.
        </PageHeaderDescription>
      </PageHeader>
    </Container>
  );
}
