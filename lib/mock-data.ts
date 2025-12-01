// Mock data for Kolabor8 Web Application Demo
// Institution: Doura National College

export type Instructor = {
  id: string;
  name: string;
  email: string;
  department: string;
  title: string;
  avatar?: string;
};

export type Student = {
  id: string;
  name: string;
  matricNo: string;
  email: string;
  avatar?: string;
};

export type Module = {
  id: string;
  code: string;
  title: string;
  description: string;
  semester: string;
  credits: number;
  instructorId: string;
  enrolledStudents: number;
  activeAssignments: number;
  schedule: string;
  lastActivity?: string;
};

export type Assignment = {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  dueDate: string;
  totalPoints: number;
  instructions?: string;
  attachments?: string[];
};

export type Submission = {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt: string;
  status: 'pending' | 'graded';
  grade?: number;
  feedback?: string;
  content?: string;
};

export type Announcement = {
  id: string;
  moduleId?: string;
  title: string;
  content: string;
  createdAt: string;
  author: string;
};

// Demo Instructor
export const demoInstructor: Instructor = {
  id: 'inst-1',
  name: 'Dr. Chukwuemeka Adebayo',
  email: 'c.adebayo@doura.edu.ng',
  department: 'Faculty of Engineering',
  title: 'Senior Lecturer',
};

// Demo Students
export const demoStudents: Student[] = [
  {
    id: 'std-1',
    name: 'Oluwaseun Bakare',
    matricNo: 'DNC/2021/ENG/0042',
    email: 'o.bakare@student.doura.edu.ng',
  },
  {
    id: 'std-2',
    name: 'Amina Mohammed',
    matricNo: 'DNC/2021/ENG/0108',
    email: 'a.mohammed@student.doura.edu.ng',
  },
  {
    id: 'std-3',
    name: 'Tochukwu Okafor',
    matricNo: 'DNC/2021/ENG/0215',
    email: 't.okafor@student.doura.edu.ng',
  },
  {
    id: 'std-4',
    name: 'Blessing Eze',
    matricNo: 'DNC/2021/ENG/0089',
    email: 'b.eze@student.doura.edu.ng',
  },
  {
    id: 'std-5',
    name: 'Yusuf Abdullahi',
    matricNo: 'DNC/2021/ENG/0156',
    email: 'y.abdullahi@student.doura.edu.ng',
  },
  {
    id: 'std-6',
    name: 'Chiamaka Nwosu',
    matricNo: 'DNC/2021/ENG/0178',
    email: 'c.nwosu@student.doura.edu.ng',
  },
  {
    id: 'std-7',
    name: 'Ibrahim Suleiman',
    matricNo: 'DNC/2021/ENG/0234',
    email: 'i.suleiman@student.doura.edu.ng',
  },
  {
    id: 'std-8',
    name: 'Ngozi Okonkwo',
    matricNo: 'DNC/2021/ENG/0067',
    email: 'n.okonkwo@student.doura.edu.ng',
  },
];

// Demo Modules
export const demoModules: Module[] = [
  {
    id: 'mod-1',
    code: 'ENG301',
    title: 'Technical Writing',
    description: 'Advanced technical writing and documentation for engineering professionals. Covers report writing, technical proposals, and professional communication.',
    semester: '2024/2025 - First Semester',
    credits: 3,
    instructorId: 'inst-1',
    enrolledStudents: 42,
    activeAssignments: 3,
    schedule: 'Monday 10:00-12:00, Thursday 14:00-16:00',
    lastActivity: '2 hours ago',
  },
  {
    id: 'mod-2',
    code: 'ENG205',
    title: 'Engineering Mathematics II',
    description: 'Advanced mathematics for engineering students including differential equations, linear algebra, and complex analysis.',
    semester: '2024/2025 - First Semester',
    credits: 4,
    instructorId: 'inst-1',
    enrolledStudents: 78,
    activeAssignments: 2,
    schedule: 'Tuesday 08:00-10:00, Friday 10:00-12:00',
    lastActivity: '1 day ago',
  },
  {
    id: 'mod-3',
    code: 'ENG401',
    title: 'Final Year Project Seminar',
    description: 'Research methodology and project management for final year engineering students. Includes proposal writing and project presentation skills.',
    semester: '2024/2025 - First Semester',
    credits: 2,
    instructorId: 'inst-1',
    enrolledStudents: 35,
    activeAssignments: 1,
    schedule: 'Wednesday 15:00-17:00',
    lastActivity: '3 days ago',
  },
];

// Demo Assignments
export const demoAssignments: Assignment[] = [
  {
    id: 'asn-1',
    moduleId: 'mod-1',
    title: 'Technical Report: Sustainable Energy Solutions',
    description: 'Write a comprehensive technical report on sustainable energy solutions for urban environments.',
    dueDate: '2024-12-15T23:59:00',
    totalPoints: 100,
    instructions: 'The report should be 2500-3000 words, include at least 10 references, and follow IEEE citation format. Include diagrams and data visualizations where appropriate.',
  },
  {
    id: 'asn-2',
    moduleId: 'mod-1',
    title: 'Professional Email Communication Exercise',
    description: 'Draft professional emails for various engineering scenarios.',
    dueDate: '2024-12-08T23:59:00',
    totalPoints: 50,
  },
  {
    id: 'asn-3',
    moduleId: 'mod-1',
    title: 'Project Proposal Document',
    description: 'Create a formal project proposal for a hypothetical engineering project.',
    dueDate: '2024-12-20T23:59:00',
    totalPoints: 150,
  },
  {
    id: 'asn-4',
    moduleId: 'mod-2',
    title: 'Differential Equations Problem Set 3',
    description: 'Solve advanced problems on second-order differential equations.',
    dueDate: '2024-12-10T23:59:00',
    totalPoints: 100,
  },
  {
    id: 'asn-5',
    moduleId: 'mod-2',
    title: 'Linear Algebra Applications',
    description: 'Apply linear algebra concepts to real-world engineering problems.',
    dueDate: '2024-12-18T23:59:00',
    totalPoints: 100,
  },
  {
    id: 'asn-6',
    moduleId: 'mod-3',
    title: 'Research Proposal Presentation',
    description: 'Present your final year project research proposal.',
    dueDate: '2024-12-12T23:59:00',
    totalPoints: 200,
  },
];

// Demo Submissions
export const demoSubmissions: Submission[] = [
  {
    id: 'sub-1',
    assignmentId: 'asn-1',
    studentId: 'std-1',
    submittedAt: '2024-12-01T14:30:00',
    status: 'pending',
  },
  {
    id: 'sub-2',
    assignmentId: 'asn-1',
    studentId: 'std-2',
    submittedAt: '2024-12-01T09:15:00',
    status: 'graded',
    grade: 85,
    feedback: 'Excellent analysis of renewable energy sources. Good use of data visualization. Consider expanding the section on implementation challenges.',
  },
  {
    id: 'sub-3',
    assignmentId: 'asn-1',
    studentId: 'std-3',
    submittedAt: '2024-12-01T16:45:00',
    status: 'pending',
  },
  {
    id: 'sub-4',
    assignmentId: 'asn-2',
    studentId: 'std-1',
    submittedAt: '2024-11-30T11:20:00',
    status: 'graded',
    grade: 45,
    feedback: 'Good professional tone. Minor formatting issues to address.',
  },
  {
    id: 'sub-5',
    assignmentId: 'asn-2',
    studentId: 'std-4',
    submittedAt: '2024-11-30T18:00:00',
    status: 'graded',
    grade: 48,
    feedback: 'Excellent communication skills demonstrated.',
  },
];

// Demo Announcements
export const demoAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    moduleId: 'mod-1',
    title: 'Assignment 1 Deadline Extended',
    content: 'Due to the ongoing campus internet issues, the deadline for the Technical Report has been extended by 3 days to December 15.',
    createdAt: '2024-11-28T10:00:00',
    author: 'Dr. Chukwuemeka Adebayo',
  },
  {
    id: 'ann-2',
    moduleId: 'mod-1',
    title: 'Guest Lecture Next Week',
    content: 'We will have a guest lecture from Engr. Sarah Obi from Shell Nigeria on "Professional Communication in the Oil & Gas Industry" next Thursday.',
    createdAt: '2024-11-25T15:30:00',
    author: 'Dr. Chukwuemeka Adebayo',
  },
  {
    id: 'ann-3',
    moduleId: 'mod-2',
    title: 'Mid-Semester Test Schedule',
    content: 'The mid-semester test will be held on December 5th. Coverage: Chapters 1-5. Bring your calculator and graph paper.',
    createdAt: '2024-11-20T09:00:00',
    author: 'Dr. Chukwuemeka Adebayo',
  },
  {
    id: 'ann-4',
    title: 'Office Hours Change',
    content: 'My office hours for this week have been moved to Friday 2-4 PM due to a faculty meeting on Wednesday.',
    createdAt: '2024-11-27T08:00:00',
    author: 'Dr. Chukwuemeka Adebayo',
  },
];

// Utility functions to get data
export function getModuleById(id: string): Module | undefined {
  return demoModules.find(m => m.id === id);
}

export function getModuleByCode(code: string): Module | undefined {
  return demoModules.find(m => m.code === code);
}

export function getAssignmentsByModuleId(moduleId: string): Assignment[] {
  return demoAssignments.filter(a => a.moduleId === moduleId);
}

export function getSubmissionsByAssignmentId(assignmentId: string): Submission[] {
  return demoSubmissions.filter(s => s.assignmentId === assignmentId);
}

export function getStudentById(id: string): Student | undefined {
  return demoStudents.find(s => s.id === id);
}

export function getAnnouncementsByModuleId(moduleId?: string): Announcement[] {
  if (!moduleId) {
    return demoAnnouncements.filter(a => !a.moduleId);
  }
  return demoAnnouncements.filter(a => a.moduleId === moduleId);
}

// Get assignment stats
export function getAssignmentStats(assignmentId: string) {
  const submissions = getSubmissionsByAssignmentId(assignmentId);
  const total = submissions.length;
  const graded = submissions.filter(s => s.status === 'graded').length;
  const pending = submissions.filter(s => s.status === 'pending').length;

  return {
    total,
    graded,
    pending,
    gradedPercentage: total > 0 ? Math.round((graded / total) * 100) : 0,
  };
}

// Get upcoming deadlines
export function getUpcomingDeadlines() {
  const now = new Date();
  return demoAssignments
    .filter(a => new Date(a.dueDate) > now)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);
}

// Get recent submissions
export function getRecentSubmissions() {
  return demoSubmissions
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    .slice(0, 5);
}
