import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContextCard from '@/components/layout/ContextCard';
import {
  demoInstructor,
  demoModules,
  getUpcomingDeadlines,
  getRecentSubmissions,
  getStudentById,
  getModuleById,
  demoAnnouncements,
} from '@/lib/mock-data';
import { Clock, Calendar, FileText, MessageSquare } from 'lucide-react';

export default function ActivityPage() {
  const upcomingDeadlines = getUpcomingDeadlines();
  const recentSubmissions = getRecentSubmissions();
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Context cards for Activity page
  const contextCards = (
    <>
      <ContextCard title="Instructor Profile">
        <div className="space-y-1">
          <p className="font-semibold text-text-primary">{demoInstructor.name}</p>
          <p className="text-xs">{demoInstructor.title}</p>
          <p className="text-xs">{demoInstructor.department}</p>
          <p className="text-xs text-info">{demoInstructor.email}</p>
        </div>
      </ContextCard>

      <ContextCard title="Current Semester">
        <div className="space-y-1">
          <p className="font-medium text-text-primary">2024/2025 - First Semester</p>
          <p className="text-xs">{demoModules.length} Modules Teaching</p>
          <p className="text-xs">
            {demoModules.reduce((acc, mod) => acc + mod.enrolledStudents, 0)} Total Students
          </p>
        </div>
      </ContextCard>
    </>
  );

  return (
    <div className="flex">
      <Sidebar contextCards={contextCards} />

      <div className="flex-1 ml-[260px]">
        <Breadcrumbs items={[{ label: 'Home', href: '/activity' }, { label: 'Activity' }]} />

        <main className="p-6 max-w-[1200px]">
          <div className="mb-6">
            <h1 className="text-text-primary mb-1">Activity</h1>
            <p className="text-sm text-text-secondary">{currentDate}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Upcoming */}
            <div className="space-y-6">
              {/* Upcoming Deadlines */}
              <div className="bg-surface border border-border rounded-md p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-warning" />
                  <h3 className="text-text-primary">Upcoming Deadlines</h3>
                </div>
                <div className="space-y-3">
                  {upcomingDeadlines.map((assignment) => {
                    const module = getModuleById(assignment.moduleId);
                    const daysUntil = Math.ceil(
                      (new Date(assignment.dueDate).getTime() - new Date().getTime()) /
                        (1000 * 60 * 60 * 24)
                    );

                    return (
                      <div
                        key={assignment.id}
                        className="border-l-4 border-accent pl-3 py-1"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-semibold text-text-primary">
                              {module?.code} - {assignment.title}
                            </p>
                            <p className="text-xs text-text-secondary">
                              Due in {daysUntil} {daysUntil === 1 ? 'day' : 'days'}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Scheduled Classes */}
              <div className="bg-surface border border-border rounded-md p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-info" />
                  <h3 className="text-text-primary">Scheduled Classes</h3>
                </div>
                <div className="space-y-3">
                  {demoModules.slice(0, 3).map((module) => (
                    <div key={module.id} className="border-l-4 border-primary pl-3 py-1">
                      <p className="text-sm font-semibold text-text-primary">
                        {module.code} - {module.title}
                      </p>
                      <p className="text-xs text-text-secondary">{module.schedule}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Recent */}
            <div className="space-y-6">
              {/* Recent Submissions */}
              <div className="bg-surface border border-border rounded-md p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-success" />
                  <h3 className="text-text-primary">Recent Submissions</h3>
                </div>
                <div className="space-y-3">
                  {recentSubmissions.map((submission) => {
                    const student = getStudentById(submission.studentId);
                    const timeAgo = Math.floor(
                      (new Date().getTime() - new Date(submission.submittedAt).getTime()) /
                        (1000 * 60 * 60)
                    );

                    return (
                      <div
                        key={submission.id}
                        className="border-l-4 border-success pl-3 py-1"
                      >
                        <p className="text-sm font-semibold text-text-primary">
                          {student?.name}
                        </p>
                        <p className="text-xs text-text-secondary">
                          Submitted {timeAgo} hours ago
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Announcements */}
              <div className="bg-surface border border-border rounded-md p-5">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-accent" />
                  <h3 className="text-text-primary">Recent Announcements</h3>
                </div>
                <div className="space-y-3">
                  {demoAnnouncements.slice(0, 3).map((announcement) => (
                    <div
                      key={announcement.id}
                      className="border-l-4 border-accent pl-3 py-1"
                    >
                      <p className="text-sm font-semibold text-text-primary">
                        {announcement.title}
                      </p>
                      <p className="text-xs text-text-secondary line-clamp-2">
                        {announcement.content}
                      </p>
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full py-2 px-4 bg-accent text-primary text-sm font-semibold rounded hover:bg-accent-dark transition-colors">
                  New Announcement
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
