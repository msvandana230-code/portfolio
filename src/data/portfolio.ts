import {
  Code2,
  Database,
  Globe,
  Layers,
  Cpu,
  GitBranch,
  type LucideIcon,
} from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
] as const;

export const PROFILE = {
  name: 'Vandana M S',
  role: 'Information Science & Engineering Student | Developer | Problem Solver',
  description:
    'Passionate about technology, programming, web development, and building practical solutions to real-world problems.',
  linkedin: 'https://www.linkedin.com/in/vandana-m-s-3a09a2385',
  phone: '8105533710',
  email: 'msvandana230@gmail.com',
  location: 'Dakshina Kannada, Karnataka',
};

export const ABOUT_TEXT = [
  'I am an Information Science and Engineering student with a strong foundation in programming, data structures, database management, and web development.',
  'I enjoy learning new technologies, building practical applications, and solving problems through technology. I am continuously developing my technical skills and looking forward to contributing to innovative software projects.',
];

export const ABOUT_CARDS = [
  { label: 'Education', value: 'B.E. Information Science & Engineering' },
  { label: 'CGPA', value: '8.7' },
  { label: 'Location', value: 'Dakshina Kannada, Karnataka' },
  { label: 'Focus', value: 'Software Development & Web Technologies' },
] as const;

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  score: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. in Information Science & Engineering',
    school: 'Srinivas Institute of Technology, Mangaluru',
    period: '2024 – 2028',
    score: 'CGPA: 8.7',
  },
  {
    degree: 'Pre-University Course (PCMS)',
    school: 'Kombettu PU College, Puttur',
    period: '2022 – 2024',
    score: 'Percentage: 82%',
  },
  {
    degree: 'SSLC',
    school: 'Balavikas English Medium School, Maani',
    period: '2021 – 2022',
    score: 'Percentage: 92%',
  },
];

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
  accent: string;
}

export const SKILLS: SkillGroup[] = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'Java', 'C', 'SQL'],
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'Web Development',
    icon: Globe,
    skills: ['HTML5', 'CSS3', 'JavaScript'],
    accent: 'from-sky-500 to-indigo-500',
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MySQL', 'SQL'],
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Advanced Java',
    icon: Layers,
    skills: ['JDBC', 'Swing', 'Collections', 'Multithreading'],
    accent: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Concepts',
    icon: Cpu,
    skills: ['OOP', 'Data Structures', 'DBMS', 'OS Basics'],
    accent: 'from-rose-500 to-pink-500',
  },
  {
    title: 'Development Tools',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'VS Code'],
    accent: 'from-cyan-500 to-blue-500',
  },
];

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  featured?: boolean;
  icon: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Automated Runway Debris Monitoring System',
    description:
      'Developed a smart computer vision system using YOLOv8 and OpenCV to detect and classify runway debris in real time using a webcam.',
    technologies: ['Python', 'OpenCV', 'YOLOv8'],
    featured: true,
    icon: 'radar',
  },
  {
    title: 'Hospital Management System',
    description:
      'Developed a web-based application to manage patient records, doctor details, appointments, billing, and reports efficiently.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    icon: 'hospital',
  },
  {
    title: 'Hospital Appointment Booking System',
    description:
      'Built a web application that allows patients to book appointments with doctors, view availability, and receive confirmations.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    icon: 'calendar',
  },
  {
    title: 'To-Do List Web Application',
    description:
      'Created a responsive To-Do List application allowing users to add, update, delete, and mark tasks as complete with data persistence using local storage.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
    icon: 'check',
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'Designed and developed a personal portfolio website to showcase skills, projects, certifications, and achievements.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    icon: 'globe',
  },
];

export interface Certification {
  title: string;
  issuer: string;
  meta?: string;
  date?: string;
  score?: string;
  category?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Python Programming',
    issuer: 'EduSkills',
  },
  {
    title: 'Full Stack Development',
    issuer: 'EduSkills',
  },
  {
    title: 'SQL & Database Management Systems',
    issuer: 'EduSkills',
  },
  {
    title: 'AWS Cloud',
    issuer: 'EduSkills',
  },
  {
    title: 'Fortinet Network Security Associate',
    issuer: 'EduSkills',
  },
  {
    title: 'Google Android Developer',
    issuer: 'EduSkills',
  },
  {
    title: 'Entrepreneurship Foundations for Deep Tech Startups',
    issuer: 'Turnip Innovations',
    score: 'Score: 100%',
    date: 'June 2026',
  },
  {
    title: 'NSPC 2026 — National Student Paryavaran Competition',
    issuer: 'Certificate of Participation',
    meta: 'Srinivas Institute of Technology, Mangaluru',
    category: 'Category: Diamond',
    date: 'August 2026',
  },
];

export interface Achievement {
  title: string;
  description: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Hackathon Participant',
    description:
      'Collaborated with team members to explore and develop innovative technology-based solutions.',
  },
  {
    title: 'NSPC 2026 Participant',
    description:
      'Successfully participated in the National Student Paryavaran Competition 2026.',
  },
];

export const INTERESTS = ['Coding', 'Problem Solving', 'Web Development', 'Reading'] as const;
