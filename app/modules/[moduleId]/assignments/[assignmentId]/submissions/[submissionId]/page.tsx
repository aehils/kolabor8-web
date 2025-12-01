'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContextCard from '@/components/layout/ContextCard';
import {
  getModuleById,
  demoAssignments,
  demoSubmissions,
  getStudentById,
} from '@/lib/mock-data';
import { Save, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GradingViewPage() {
  const params = useParams();
  const moduleId = params.moduleId as string;
  const assignmentId = params.assignmentId as string;
  const submissionId = params.submissionId as string;

  const module = getModuleById(moduleId);
  const assignment = demoAssignments.find((a) => a.id === assignmentId);
  const submission = demoSubmissions.find((s) => s.id === submissionId);
  const student = submission ? getStudentById(submission.studentId) : null;

  const [grade, setGrade] = useState(submission?.grade?.toString() || '');
  const [feedback, setFeedback] = useState(submission?.feedback || '');

  if (!module || !assignment || !submission || !student) {
    return <div>Submission not found</div>;
  }

  const handleSave = () => {
    alert(`Grade saved: ${grade}/${assignment.totalPoints}\nFeedback: ${feedback}`);
  };

  // Context cards for Grading View
  const contextCards = (
    <>
      <ContextCard title="Student Info">
        <div className="space-y-1">
          <p className="font-semibold text-text-primary">{student.name}</p>
          <p className="text-xs text-text-muted">{student.matricNo}</p>
          <p className="text-xs text-info">{student.email}</p>
        </div>
      </ContextCard>

      <ContextCard title="Submission Details">
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-xs">Submitted:</span>
            <span className="text-xs font-medium text-text-primary">
              {new Date(submission.submittedAt).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs">Status:</span>
            <span className="text-xs font-medium text-text-primary">
              {submission.status}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs">Max Points:</span>
            <span className="text-xs font-medium text-text-primary">
              {assignment.totalPoints}
            </span>
          </div>
        </div>
      </ContextCard>

      <ContextCard title="Rubric">
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span>Content Quality</span>
            <span className="font-medium">40%</span>
          </div>
          <div className="flex justify-between">
            <span>Structure</span>
            <span className="font-medium">30%</span>
          </div>
          <div className="flex justify-between">
            <span>References</span>
            <span className="font-medium">20%</span>
          </div>
          <div className="flex justify-between">
            <span>Formatting</span>
            <span className="font-medium">10%</span>
          </div>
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
            { label: assignment.title, href: `/modules/${moduleId}/assignments/${assignmentId}` },
            { label: 'Grading' },
          ]}
        />

        <main className="p-6">
          {/* Navigation Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-text-primary mb-1">
                {student.name} - {assignment.title}
              </h1>
              <p className="text-sm text-text-secondary">
                Submitted: {new Date(submission.submittedAt).toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 border border-border rounded hover:bg-background transition-colors">
                <ChevronLeft className="w-5 h-5 text-text-secondary" />
              </button>
              <span className="text-sm text-text-secondary px-3">1 / 5</span>
              <button className="p-2 border border-border rounded hover:bg-background transition-colors">
                <ChevronRight className="w-5 h-5 text-text-secondary" />
              </button>
            </div>
          </div>

          {/* Split View */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Submission Content */}
            <div className="bg-surface border border-border rounded-md p-5 h-[600px] overflow-y-auto">
              <h3 className="text-text-primary mb-4">Student Submission</h3>
              <div className="prose prose-sm max-w-none text-text-secondary">
                <p className="mb-4">
                  This is a placeholder for the student's submission content. In a real
                  implementation, this would display the actual document, PDF, or text
                  submitted by the student.
                </p>
                <p className="mb-4">
                  The submission could be rendered as a document viewer, embedded PDF, or
                  formatted text depending on the file type.
                </p>
                <h4 className="font-semibold text-text-primary mt-6 mb-2">
                  Sample Submission Content
                </h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
                  tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                  veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                  commodo consequat.
                </p>
                <p className="mt-4">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
                  proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>

            {/* Right: Grading Panel */}
            <div className="space-y-4">
              {/* Grade Input */}
              <div className="bg-surface border border-border rounded-md p-5">
                <label className="block mb-2">
                  <span className="text-sm font-semibold text-text-primary">Grade</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max={assignment.totalPoints}
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-24 px-3 py-2 border border-border rounded text-text-primary text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="0"
                  />
                  <span className="text-lg font-semibold text-text-secondary">
                    / {assignment.totalPoints}
                  </span>
                </div>
              </div>

              {/* Feedback */}
              <div className="bg-surface border border-border rounded-md p-5">
                <label className="block mb-2">
                  <span className="text-sm font-semibold text-text-primary">Feedback</span>
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={8}
                  className="w-full px-3 py-2 border border-border rounded text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Enter your feedback for the student..."
                />
              </div>

              {/* Rubric Checklist */}
              <div className="bg-surface border border-border rounded-md p-5">
                <h4 className="text-sm font-semibold text-text-primary mb-3">
                  Rubric Criteria
                </h4>
                <div className="space-y-2">
                  {[
                    'Content demonstrates thorough understanding',
                    'Well-structured and organized',
                    'Proper citations and references',
                    'Professional formatting',
                  ].map((criterion, index) => (
                    <label key={index} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-primary border-border rounded focus:ring-2 focus:ring-primary"
                      />
                      <span className="text-sm text-text-secondary">{criterion}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 px-4 bg-success text-white font-semibold rounded hover:bg-success/90 transition-colors flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Save & Next
                </button>
                <Link
                  href={`/modules/${moduleId}/assignments/${assignmentId}`}
                  className="py-3 px-4 border border-border text-text-secondary font-semibold rounded hover:bg-background transition-colors"
                >
                  Cancel
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
