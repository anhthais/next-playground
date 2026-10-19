import { Suspense } from 'react';

import { ActivityFeed } from '@/app/(account)/account/@activity/_components/activity-feed';
import { getAccountActivity } from '@/features/account/repository';
import { requireViewer } from '@/lib/auth/dal';

import { ActivityPanelSkeleton } from './_components/activity-panel-skeleton';

export default function AccountActivitySlot() {
  return (
    <Suspense fallback={<ActivityPanelSkeleton />}>
      <AccountActivityContent />
    </Suspense>
  );
}

async function AccountActivityContent() {
  const viewer = await requireViewer();
  const activity = await getAccountActivity(viewer.id);

  return <ActivityFeed activity={activity} />;
}
