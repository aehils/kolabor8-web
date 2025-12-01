import Link from 'next/link';
import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { demoModules } from '@/lib/mock-data';
import { Users, FileText, Clock } from 'lucide-react';

export default function ModulesPage() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 ml-[260px]">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/activity' },
            { label: 'My Modules' },
          ]}
        />

        <main className="p-6 max-w-[1200px]">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-text-primary mb-1">My Modules</h1>
              <p className="text-sm text-text-secondary">
                2024/2025 - First Semester
              </p>
            </div>

            <select className="px-4 py-2 border border-border rounded bg-surface text-text-primary text-sm">
              <option>2024/2025 - First Semester</option>
              <option>2023/2024 - Second Semester</option>
              <option>2023/2024 - First Semester</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {demoModules.map((module) => (
              <Link
                key={module.id}
                href={`/modules/${module.id}`}
                className="block bg-surface border border-border rounded-md p-5 hover:shadow-lg hover:border-primary transition-all group"
              >
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-primary group-hover:text-primary-light transition-colors">
                    {module.code}
                  </h3>
                  <p className="text-text-primary font-semibold mt-1">
                    {module.title}
                  </p>
                </div>

                <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-4">
                  {module.semester}
                </div>

                <div className="flex items-center justify-between text-sm text-text-secondary border-t border-border pt-3">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{module.enrolledStudents} Students</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="w-4 h-4" />
                    <span>{module.activeAssignments} Active</span>
                  </div>
                </div>

                {module.lastActivity && (
                  <div className="flex items-center gap-1 text-xs text-text-muted mt-2">
                    <Clock className="w-3 h-3" />
                    <span>Last activity: {module.lastActivity}</span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
