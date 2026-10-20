import type { ReactNode } from 'react';

export default function AccountDashboardLayout({
  activity,
  children,
  orders,
}: {
  activity: ReactNode;
  children: ReactNode;
  orders: ReactNode;
}) {
  return (
    <main className="page-content">
      <header className="page-intro">
        <p className="eyebrow">Your account</p>
        <h1>Welcome back.</h1>
        <p>Manage your profile and keep track of your purchases in one place.</p>
      </header>
      <div className="grid items-start gap-6">
        {children}
        {orders}
        {activity}
      </div>
    </main>
  );
}
