'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContextCard from '@/components/layout/ContextCard';
import {
  getModuleById,
  getAssignmentsByModuleId,
  getAnnouncementsByModuleId,
  demoStudents,
} from '@/lib/mock-data';
import { Plus, Upload, MessageSquare, Calendar, CheckCircle, Clock } from 'lucide-react';

type Tab = 'overview' | 'materials' | 'assignments' | 'students' | 'grades';

export default function ModuleDetailPage() {
  const params = useParams();
  const moduleId = params.moduleId as string;
  const module = getModuleById(moduleId);
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  if (!module) {
    return <div>Module not found</div>;
  }

  const assignments = getAssignmentsByModuleId(moduleId);
  const announcements = getAnnouncementsByModuleId(moduleId);

  // Context cards for Module Detail page
  const contextCards = (
    <>
      <ContextCard title="Module Info">
        <div className="space-y-1">
          <p className="font-semibold text-text-primary">{module.code}</p>
          <p className="text-xs">{module.title}</p>
          <p className="text-xs text-text-muted">{module.credits} Credits</p>
          <p className="text-xs text-text-muted">{module.semester}</p>
        </div>
      </ContextCard>

      <ContextCard title="Quick Actions">
        <div className="space-y-2">
          <button className="w-full py-2 px-3 bg-primary text-white text-xs font-medium rounded hover:bg-primary-light transition-colors flex items-center justify-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Post Announcement
          </button>
          <button className="w-full py-2 px-3 bg-accent text-primary text-xs font-medium rounded hover:bg-accent-dark transition-colors flex items-center justify-center gap-2">
            <Upload className="w-4 h-4" />
            Add Material
          </button>
          <button className="w-full py-2 px-3 bg-success text-white text-xs font-medium rounded hover:bg-success/90 transition-colors flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            Create Assignment
          </button>
        </div>
      </ContextCard>
    </>
  );

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'materials', label: 'Materials' },
    { id: 'assignments', label: 'Assignments' },
    { id: 'students', label: 'Students' },
    { id: 'grades', label: 'Grades' },
  ];

  return (
    <div className="flex">
      <Sidebar contextCards={contextCards} />

      <div className="flex-1 ml-[260px]">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/activity' },
            { label: 'My Modules', href: '/modules' },
            { label: module.code },
          ]}
        />

        <main className="p-6 max-w-[1200px]">
          {/* Module Header */}
          <div className="mb-6">
            <h1 className="text-text-primary mb-1">
              {module.code} - {module.title}
            </h1>
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
              {module.semester}
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-border mb-6">
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Module Description */}
              <div className="bg-surface border border-border rounded-md p-5">
                <h3 className="text-text-primary mb-3">Module Description</h3>
                <p className="text-sm text-text-secondary">{module.description}</p>
              </div>

              {/* Schedule */}
              <div className="bg-surface border border-border rounded-md p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-5 h-5 text-info" />
                  <h3 className="text-text-primary">Schedule</h3>
                </div>
                <p className="text-sm text-text-secondary">{module.schedule}</p>
              </div>

              {/* Announcements */}
              <div className="bg-surface border border-border rounded-md p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-accent" />
                    <h3 className="text-text-primary">Announcements</h3>
                  </div>
                  <button className="text-sm text-primary hover:text-primary-light">
                    View All
                  </button>
                </div>
                <div className="space-y-3">
                  {announcements.slice(0, 3).map((announcement) => (
                    <div
                      key={announcement.id}
                      className="border-l-4 border-accent pl-3 py-2"
                    >
                      <p className="text-sm font-semibold text-text-primary">
                        {announcement.title}
                      </p>
                      <p className="text-xs text-text-secondary mt-1">
                        {announcement.content}
                      </p>
                      <p className="text-xs text-text-muted mt-1">
                        {new Date(announcement.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-text-primary">Course Materials</h3>
                <button className="px-4 py-2 bg-accent text-primary text-sm font-medium rounded hover:bg-accent-dark transition-colors flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Material
                </button>
              </div>

              {[1, 2, 3, 4, 5].map((week) => (
                <details key={week} className="bg-surface border border-border rounded-md">
                  <summary className="px-5 py-3 cursor-pointer hover:bg-background transition-colors font-semibold text-text-primary">
                    Week {week}
                  </summary>
                  <div className="px-5 py-3 border-t border-border space-y-2">
                    <p className="text-sm text-text-secondary">Lecture slides, readings, and videos will appear here.</p>
                  </div>
                </details>
              ))}
            </div>
          )}

          {activeTab === 'assignments' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-text-primary">Assignments</h3>
                <button className="px-4 py-2 bg-success text-white text-sm font-medium rounded hover:bg-success/90 transition-colors flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Create Assignment
                </button>
              </div>

              <div className="space-y-3">
                {assignments.map((assignment) => (
                  <Link
                    key={assignment.id}
                    href={`/modules/${moduleId}/assignments/${assignment.id}`}
                    className="block bg-surface border border-border rounded-md p-4 hover:shadow-md hover:border-primary transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-text-primary mb-1">
                          {assignment.title}
                        </h4>
                        <p className="text-sm text-text-secondary mb-2">
                          {assignment.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-text-muted">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Due: {new Date(assignment.dueDate).toLocaleDateString()}
                          </div>
                          <div>
                            {assignment.totalPoints} points
                          </div>
                        </div>
                      </div>
                      <div className="ml-4">
                        <span className="inline-block px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                          Active
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="bg-surface border border-border rounded-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-background border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                      Matric No
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                      Email
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                      Attendance
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {demoStudents.map((student) => (
                    <tr
                      key={student.id}
                      className="border-b border-border hover:bg-background transition-colors"
                    >
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {student.matricNo}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-text-primary">
                        {student.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {student.email}
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {Math.floor(Math.random() * 20) + 80}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'grades' && (
            <div className="bg-surface border border-border rounded-md p-5">
              <h3 className="text-text-primary mb-4">Gradebook</h3>
              <p className="text-sm text-text-secondary">
                Gradebook view coming soon. This will show a comprehensive grade table for all students and assignments.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
