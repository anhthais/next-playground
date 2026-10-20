import { Suspense } from 'react';

import { ActivityFeed } from '@/app/(account)/account/@activity/_components/activity-feed';
import { parseAccountPage } from '@/features/account/pagination';
import { accountActivityPageSize, getAccountActivityPage } from '@/features/account/repository';
import { requireViewer } from '@/lib/auth/dal';

import { ActivityPanelSkeleton } from './_components/activity-panel-skeleton';

export default function AccountActivitySlot({ searchParams }: PageProps<'/account'>) {
  return (
    <Suspense fallback={<ActivityPanelSkeleton />}>
      <AccountActivityContent searchParams={searchParams} />
    </Suspense>
  );
}

async function AccountActivityContent({
  searchParams,
}: Pick<PageProps<'/account'>, 'searchParams'>) {
  const viewer = await requireViewer();
  const params = await searchParams;
  const requestedPage = parseAccountPage(params.activityPage);
  const result = await getAccountActivityPage(viewer.id, requestedPage, accountActivityPageSize);
  const totalPages = Math.max(1, Math.ceil(result.totalCount / accountActivityPageSize));
  const page = Math.min(requestedPage, totalPages);
  const activityPage =
    page === requestedPage
      ? result
      : await getAccountActivityPage(viewer.id, page, accountActivityPageSize);

  return (
    <ActivityFeed
      activity={activityPage.items}
      page={page}
      pageSize={accountActivityPageSize}
      totalCount={activityPage.totalCount}
    />
  );
}
