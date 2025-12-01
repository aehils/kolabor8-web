'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, User } from 'lucide-react';
import { demoInstructor } from '@/lib/mock-data';

type DropdownItem = {
  label: string;
  href: string;
};

type NavDropdown = {
  label: string;
  items: DropdownItem[];
};

const navigationDropdowns: NavDropdown[] = [
  {
    label: 'General',
    items: [
      { label: 'University Calendar', href: '/calendar' },
      { label: 'Library Portal', href: '/library' },
      { label: 'Campus Map', href: '/campus-map' },
      { label: 'Contact Directory', href: '/directory' },
      { label: 'IT Support', href: '/support' },
    ],
  },
  {
    label: 'Staff',
    items: [
      { label: 'My Modules', href: '/modules' },
      { label: 'Grade Submissions', href: '/grades' },
      { label: 'Office Hours', href: '/office-hours' },
      { label: 'Department Resources', href: '/resources' },
      { label: 'Faculty Handbook', href: '/handbook' },
    ],
  },
  {
    label: 'Student',
    items: [
      { label: 'Course Registration', href: '/registration' },
      { label: 'View Results', href: '/results' },
      { label: 'Fee Payment', href: '/fees' },
      { label: 'Request Transcript', href: '/transcript' },
      { label: 'Hostel Application', href: '/hostel' },
    ],
  },
];

const profileMenuItems: DropdownItem[] = [
  { label: 'View Profile', href: '/profile' },
  { label: 'Account Settings', href: '/settings' },
  { label: 'Notification Preferences', href: '/notifications' },
  { label: 'Help & Support', href: '/help' },
  { label: 'Sign Out', href: '/signout' },
];

function Dropdown({ dropdown }: { dropdown: NavDropdown }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        className="flex items-center gap-1 px-4 py-2 text-white hover:bg-primary-light transition-colors"
      >
        {dropdown.label}
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-0 w-56 bg-surface border border-border rounded shadow-lg z-50">
          {dropdown.items.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="block px-4 py-2.5 text-sm text-text-primary hover:bg-background transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        className="flex items-center gap-2 px-4 py-2 text-white hover:bg-primary-light transition-colors rounded"
      >
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
          <User className="w-5 h-5 text-primary" />
        </div>
        <span className="font-medium">Dr. {demoInstructor.name.split(' ').pop()}</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-0 w-56 bg-surface border border-border rounded shadow-lg z-50">
          {profileMenuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="block px-4 py-2.5 text-sm text-text-primary hover:bg-background transition-colors"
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
      <div className="h-14 bg-primary flex items-center justify-between px-6">
        <Link href="/activity" className="flex items-center gap-3">
          {/* Logo placeholder - replace with actual logo */}
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <span className="text-primary font-bold text-sm">D</span>
          </div>
          <span className="text-white font-semibold text-lg">
            Doura National College
          </span>
        </Link>

        <ProfileDropdown />
      </div>

      {/* Row 2: Navigation Dropdowns */}
      <div className="h-11 bg-primary-dark flex items-center px-6">
        {navigationDropdowns.map((dropdown, index) => (
          <Dropdown key={index} dropdown={dropdown} />
        ))}
      </div>
    </header>
  );
}
