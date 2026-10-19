import { Suspense } from 'react';

import { AccountOverview } from '@/app/(account)/account/_components/account-overview';
import { getAccountOverview } from '@/features/account/repository';
import { requireViewer } from '@/lib/auth/dal';

import { AccountPageSkeleton } from './_components/account-page-skeleton';

export default function AccountPage() {
  return (
    <Suspense fallback={<AccountPageSkeleton />}>
      <AccountOverviewContent />
    </Suspense>
  );
}

async function AccountOverviewContent() {
  const viewer = await requireViewer();
  const overview = await getAccountOverview(viewer.id);

  return <AccountOverview overview={overview} />;
}
