'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  BarChart3,
  BookOpen,
  FileText,
  Mail,
  Calendar,
  GraduationCap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

const primaryNavItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: <Home className="w-5 h-5" />,
  },
  {
    label: 'Courses',
    href: '/modules',
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    label: 'Assignments',
    href: '/assessments',
    icon: <FileText className="w-5 h-5" />,
  },
];

const secondaryNavItems: NavItem[] = [
  {
    label: 'Grades',
    href: '/grades',
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    label: 'Calendar',
    href: '/calendar',
    icon: <Calendar className="w-5 h-5" />,
  },
];

export default function Sidebar({ contextCards }: { contextCards?: React.ReactNode }) {
  const pathname = usePathname();
  const [activeRole, setActiveRole] = useState<'student' | 'instructor'>('student');

  return (
    <aside className="fixed left-0 top-[64px] bottom-0 w-[260px] bg-background border-r border-border p-4 overflow-y-auto">
      {/* Role Toggle */}
      <div className="flex gap-1 p-1 bg-surface border border-border rounded-lg mb-4">
        <button
          onClick={() => setActiveRole('student')}
          className={cn(
            'flex-1 px-3 py-2 text-sm font-medium rounded transition-colors',
            activeRole === 'student'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          Student
        </button>
        <button
          onClick={() => setActiveRole('instructor')}
          className={cn(
            'flex-1 px-3 py-2 text-sm font-medium rounded transition-colors',
            activeRole === 'instructor'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          Instructor
        </button>
      </div>

      {/* Primary Navigation Card */}
      <nav className="bg-surface border border-border rounded-md mb-4">
        {primaryNavItems.map((item, index) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

          return (
            <Link
              key={index}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 text-sm transition-colors',
                'hover:bg-primary/5 border-l-4',
                isActive
                  ? 'border-accent bg-primary/5 font-semibold text-text-primary'
                  : 'border-transparent text-text-secondary'
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}

        {/* Separator */}
        <div className="h-px bg-border my-2 mx-3" />

        {secondaryNavItems.map((item, index) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={index}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 text-sm transition-colors',
                'hover:bg-primary/5 border-l-4',
                isActive
                  ? 'border-accent bg-primary/5 font-semibold text-text-primary'
                  : 'border-transparent text-text-secondary'
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Context Cards */}
      {contextCards && (
        <div className="space-y-4">
          {contextCards}
        </div>
      )}
    </aside>
  );
}
