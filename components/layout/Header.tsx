'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, User } from 'lucide-react';
import { demoInstructor } from '@/lib/mock-data';

type ProfileMenuItem = {
  label: string;
  href: string;
};

const profileMenuItems: ProfileMenuItem[] = [
  { label: 'View Profile', href: '/profile' },
  { label: 'Account Settings', href: '/settings' },
  { label: 'Notification Preferences', href: '/notifications' },
  { label: 'Help & Support', href: '/help' },
  { label: 'Sign Out', href: '/signout' },
];


function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        className="flex items-center gap-2 px-3 py-2 text-text-primary hover:bg-background transition-colors rounded-lg border border-transparent hover:border-border"
      >
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
        <span className="font-medium text-sm">Sarah</span>
        <ChevronDown className="w-4 h-4 text-text-secondary" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-surface border border-border rounded-lg shadow-lg z-50">
          {profileMenuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="block px-4 py-2.5 text-sm text-text-primary hover:bg-background transition-colors first:rounded-t-lg last:rounded-b-lg"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Row 1: Institution Bar */}
      <div className="h-16 bg-white border-b border-border flex items-center justify-between px-6">
        <Link href="/dashboard" className="flex items-center gap-3">
          {/* Logo */}
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l9-5-9-5-9 5 9 5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-text-primary font-bold text-lg leading-tight">
              UniLearn
            </span>
            <span className="text-text-secondary text-xs leading-tight">
              Learning Portal
            </span>
          </div>
        </Link>

        <ProfileDropdown />
      </div>
    </header>
  );
}
