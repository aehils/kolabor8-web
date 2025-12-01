import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { Calendar as CalendarIcon } from 'lucide-react';

export default function CalendarPage() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 ml-[260px]">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/activity' },
            { label: 'Calendar' },
          ]}
        />

        <main className="p-6 max-w-[1200px]">
          <div className="mb-6">
            <h1 className="text-text-primary mb-1">Calendar</h1>
            <p className="text-sm text-text-secondary">
              View and manage your academic schedule
            </p>
          </div>

          <div className="bg-surface border border-border rounded-md p-12 text-center">
            <CalendarIcon className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-text-primary mb-2">Academic Calendar</h3>
            <p className="text-sm text-text-secondary max-w-md mx-auto">
              This page will display a calendar view showing class schedules, assignment
              deadlines, exam dates, and other important academic events.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
