import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContextCard from '@/components/layout/ContextCard';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  TrendingUp,
  Calendar,
  Bell,
} from 'lucide-react';

export default function DashboardPage() {
  // Mock student data
  const studentName = 'Sarah';

  // Stats data
  const stats = [
    {
      label: 'Active Courses',
      value: '5',
      icon: <BookOpen className="w-6 h-6" />,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Assignments Due',
      value: '3',
      icon: <Clock className="w-6 h-6" />,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      label: 'Completed',
      value: '12',
      icon: <CheckCircle2 className="w-6 h-6" />,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      label: 'Average Grade',
      value: '87%',
      icon: <TrendingUp className="w-6 h-6" />,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ];

  // Upcoming assignments data
  const upcomingAssignments = [
    {
      id: 1,
      title: 'Binary Search Trees Implementation',
      course: 'Introduction to Computer Science',
      dueDate: 'Dec 3, 2024',
      status: 'Pending',
      statusColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      id: 2,
      title: 'Integration Techniques Problem Set',
      course: 'Calculus II',
      dueDate: 'Dec 5, 2024',
      status: 'Pending',
      statusColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      id: 3,
      title: 'Quantum Mechanics Lab Report',
      course: 'Modern Physics',
      dueDate: 'Dec 10, 2024',
      status: 'Submitted',
      statusColor: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  // Announcements data
  const announcements = [
    {
      id: 1,
      title: 'Final Exam Schedule Posted',
      course: 'Introduction to Computer Science',
      timeAgo: '2 days ago',
    },
    {
      id: 2,
      title: 'Office Hours This Week',
      course: 'Calculus II',
      timeAgo: '3 days ago',
    },
    {
      id: 3,
      title: 'Guest Lecture on Thursday',
      course: 'Modern Physics',
      timeAgo: '5 days ago',
    },
  ];

  // Courses data
  const courses = [
    {
      id: 1,
      code: 'CS 101',
      title: 'Introduction to Computer Science',
      color: 'bg-blue-500',
    },
    {
      id: 2,
      code: 'MATH 201',
      title: 'Calculus II',
      color: 'bg-purple-500',
    },
    {
      id: 3,
      code: 'PHYS 301',
      title: 'Modern Physics',
      color: 'bg-green-500',
    },
    {
      id: 4,
      code: 'ENG 102',
      title: 'Academic Writing',
      color: 'bg-orange-500',
    },
  ];

  // Context cards for Dashboard
  const contextCards = (
    <>
      <ContextCard title="Quick Actions">
        <div className="space-y-2">
          <button className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-background rounded transition-colors">
            View Schedule
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-background rounded transition-colors">
            Submit Assignment
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-background rounded transition-colors">
            Check Grades
          </button>
        </div>
      </ContextCard>

      <ContextCard title="Current Semester">
        <div className="space-y-1">
          <p className="font-medium text-text-primary">Fall 2024</p>
          <p className="text-xs text-text-secondary">5 Courses Enrolled</p>
          <p className="text-xs text-text-secondary">15 Credit Hours</p>
        </div>
      </ContextCard>
    </>
  );

  return (
    <div className="flex">
      <Sidebar contextCards={contextCards} />

      <div className="flex-1 ml-[260px]">
        <Breadcrumbs items={[{ label: 'Home', href: '/dashboard' }, { label: 'Dashboard' }]} />

        <main className="p-6 max-w-[1400px]">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              Welcome back, {studentName}!
            </h1>
            <p className="text-text-secondary">
              Here's what's happening with your courses today.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-text-primary">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} ${stat.iconColor} p-3 rounded-lg`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Upcoming Assignments */}
            <div className="bg-surface border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-text-primary" />
                <h2 className="text-xl font-semibold text-text-primary">Upcoming Assignments</h2>
              </div>
              <div className="space-y-4">
                {upcomingAssignments.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-background transition-colors"
                  >
                    <div className={`${assignment.bgColor} p-2 rounded-full mt-1`}>
                      <Clock className={`w-4 h-4 ${assignment.statusColor}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-text-primary mb-1">
                        {assignment.title}
                      </h3>
                      <p className="text-xs text-text-secondary mb-1">{assignment.course}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-text-secondary">Due: {assignment.dueDate}</p>
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded ${assignment.bgColor} ${assignment.statusColor}`}
                        >
                          {assignment.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Announcements */}
            <div className="bg-surface border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-5 h-5 text-text-primary" />
                <h2 className="text-xl font-semibold text-text-primary">Announcements</h2>
              </div>
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="p-3 rounded-lg hover:bg-background transition-colors"
                  >
                    <h3 className="text-sm font-semibold text-text-primary mb-1">
                      {announcement.title}
                    </h3>
                    <p className="text-xs text-text-secondary mb-1">{announcement.course}</p>
                    <p className="text-xs text-text-muted">{announcement.timeAgo}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* My Courses */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">My Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="group cursor-pointer"
                >
                  <div
                    className={`${course.color} text-white rounded-lg p-6 h-32 flex flex-col justify-between hover:opacity-90 transition-opacity`}
                  >
                    <div>
                      <p className="text-sm font-semibold mb-1">{course.code}</p>
                      <p className="text-xs opacity-90">{course.title}</p>
                    </div>
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
