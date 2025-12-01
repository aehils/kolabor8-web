'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContextCard from '@/components/layout/ContextCard';
import {
  getModuleById,
  demoAssignments,
  getSubmissionsByAssignmentId,
  getStudentById,
  getAssignmentStats,
} from '@/lib/mock-data';
import { Clock, FileText, CheckCircle, AlertCircle } from 'lucide-react';

export default function AssignmentDetailPage() {
  const params = useParams();
  const moduleId = params.moduleId as string;
  const assignmentId = params.assignmentId as string;

  const module = getModuleById(moduleId);
  const assignment = demoAssignments.find((a) => a.id === assignmentId);
  const submissions = getSubmissionsByAssignmentId(assignmentId);
  const stats = getAssignmentStats(assignmentId);

  if (!module || !assignment) {
    return <div>Assignment not found</div>;
  }

  const daysUntilDue = Math.ceil(
    (new Date(assignment.dueDate).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );

  // Context cards for Assignment Detail page
  const contextCards = (
    <>
      <ContextCard title="Submission Stats">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs">Total:</span>
            <span className="font-semibold text-text-primary">{stats.total}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs">Graded:</span>
            <span className="font-semibold text-success">{stats.graded}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs">Pending:</span>
            <span className="font-semibold text-warning">{stats.pending}</span>
          </div>
          <div className="w-full bg-background rounded-full h-2 mt-3">
            <div
              className="bg-success h-2 rounded-full transition-all"
              style={{ width: `${stats.gradedPercentage}%` }}
            />
          </div>
          <p className="text-xs text-center text-text-muted">
            {stats.gradedPercentage}% Graded
          </p>
        </div>
      </ContextCard>

      <ContextCard title="Due Date">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-text-primary">
            {new Date(assignment.dueDate).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <p className="text-xs text-warning">
            {daysUntilDue > 0 ? `${daysUntilDue} days remaining` : 'Past due'}
          </p>
        </div>
      </ContextCard>

      <ContextCard title="Quick Actions">
        <div className="space-y-2">
          <button className="w-full py-2 px-3 bg-info text-white text-xs font-medium rounded hover:bg-info/90 transition-colors">
            Extend Deadline
          </button>
          <button className="w-full py-2 px-3 bg-accent text-primary text-xs font-medium rounded hover:bg-accent-dark transition-colors">
            Send Reminder
          </button>
        </div>
      </ContextCard>
    </>
  );

  return (
    <div className="flex">
      <Sidebar contextCards={contextCards} />

      <div className="flex-1 ml-[260px]">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/activity' },
            { label: 'My Modules', href: '/modules' },
            { label: module.code, href: `/modules/${moduleId}` },
            { label: 'Assignments', href: `/modules/${moduleId}` },
            { label: assignment.title },
          ]}
        />

        <main className="p-6 max-w-[1200px]">
          {/* Assignment Header */}
          <div className="mb-6">
            <h1 className="text-text-primary mb-2">{assignment.title}</h1>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Due: {new Date(assignment.dueDate).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                {assignment.totalPoints} points
              </div>
            </div>
          </div>

          {/* Assignment Description */}
          <div className="bg-surface border border-border rounded-md p-5 mb-6">
            <h3 className="text-text-primary mb-3">Description</h3>
            <p className="text-sm text-text-secondary mb-4">
              {assignment.description}
            </p>
            {assignment.instructions && (
              <>
                <h4 className="text-text-primary text-sm font-semibold mb-2">
                  Instructions
                </h4>
                <p className="text-sm text-text-secondary">
                  {assignment.instructions}
                </p>
              </>
            )}
          </div>

          {/* Submissions List */}
          <div className="bg-surface border border-border rounded-md overflow-hidden">
            <div className="px-5 py-3 bg-background border-b border-border">
              <h3 className="text-text-primary">Submissions</h3>
            </div>

            <table className="w-full">
              <thead className="bg-background border-b border-border">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                    Student
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                    Submitted At
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                    Grade
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-text-primary">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission) => {
                  const student = getStudentById(submission.studentId);

                  return (
                    <tr
                      key={submission.id}
                      className="border-b border-border hover:bg-background transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm font-medium text-text-primary">
                            {student?.name}
                          </p>
                          <p className="text-xs text-text-muted">
                            {student?.matricNo}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {new Date(submission.submittedAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        {submission.status === 'graded' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                            <CheckCircle className="w-3 h-3" />
                            Graded
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-warning/10 text-warning text-xs font-medium rounded-full">
                            <AlertCircle className="w-3 h-3" />
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {submission.grade !== undefined ? (
                          <span className="text-sm font-semibold text-text-primary">
                            {submission.grade}/{assignment.totalPoints}
                          </span>
                        ) : (
                          <span className="text-sm text-text-muted">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/modules/${moduleId}/assignments/${assignmentId}/submissions/${submission.id}`}
                          className="text-sm text-primary hover:text-primary-light font-medium"
                        >
                          {submission.status === 'graded' ? 'View' : 'Grade'}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
