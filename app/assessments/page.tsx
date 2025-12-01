import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { FileText } from 'lucide-react';

export default function AssessmentsPage() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 ml-[260px]">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/activity' },
            { label: 'Assessments' },
          ]}
        />

        <main className="p-6 max-w-[1200px]">
          <div className="mb-6">
            <h1 className="text-text-primary mb-1">Assessments</h1>
            <p className="text-sm text-text-secondary">
              View and manage all assessments across your modules
            </p>
          </div>

          <div className="bg-surface border border-border rounded-md p-12 text-center">
            <FileText className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-text-primary mb-2">Assessments Overview</h3>
            <p className="text-sm text-text-secondary max-w-md mx-auto">
              This page will display a comprehensive view of all assessments across your
              modules, including upcoming deadlines, pending grading, and submission
              statistics.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
