import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { Mail } from 'lucide-react';

export default function EmailPage() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 ml-[260px]">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/activity' },
            { label: 'Email' },
          ]}
        />

        <main className="p-6 max-w-[1200px]">
          <div className="mb-6">
            <h1 className="text-text-primary mb-1">Email</h1>
            <p className="text-sm text-text-secondary">
              Manage communications with students and colleagues
            </p>
          </div>

          <div className="bg-surface border border-border rounded-md p-12 text-center">
            <Mail className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-text-primary mb-2">Email System</h3>
            <p className="text-sm text-text-secondary max-w-md mx-auto">
              This page will provide an integrated email interface for communicating with
              students, sending announcements, and managing course-related correspondence.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
