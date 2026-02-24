
import React from 'react';
import { LayoutDashboard, UserCircle, Briefcase, GraduationCap, FileText, School, ClipboardList, LogOut } from 'lucide-react';

export const DEGREES = ['BSc', 'BCom', 'BA', 'BTech', 'BBA', 'BCA', 'BArch', 'LLB'];

export const SKILLS_LIST = [
  'Python', 'JavaScript', 'Java', 'C++', 'SQL', 'React', 'Node.js', 
  'Data Analysis', 'Machine Learning', 'Cloud Computing', 'Cybersecurity',
  'Marketing', 'Accounting', 'Financial Modeling', 'Public Speaking', 
  'Content Writing', 'UI/UX Design', 'Project Management'
];

export const INTERESTS_LIST = [
  'Artificial Intelligence', 'Software Engineering', 'Finance & Banking',
  'Digital Marketing', 'Data Science', 'Human Resources', 'Entrepreneurship',
  'Scientific Research', 'Teaching', 'Creative Arts', 'Law & Justice'
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'profile', label: 'My Profile', icon: <UserCircle size={20} /> },
  { id: 'careers', label: 'Careers', icon: <Briefcase size={20} /> },
  { id: 'pg', label: 'PG Programs', icon: <GraduationCap size={20} /> },
  { id: 'exams', label: 'Exams', icon: <ClipboardList size={20} /> },
  { id: 'universities', label: 'Universities', icon: <School size={20} /> },
  { id: 'resume', label: 'Resume Builder', icon: <FileText size={20} /> },
];

export const MOCK_EXAMS = [
  { id: '1', name: 'GATE', conducting_body: 'IITs', official_link: 'https://gate.iitkgp.ac.in', application_status: 'Closed', last_date: '2024-10-31', eligibility: 'Engineering Final Year', exam_date: 'Feb 2025' },
  { id: '2', name: 'CAT', conducting_body: 'IIMs', official_link: 'https://iimcat.ac.in', application_status: 'Upcoming', last_date: '2024-09-15', eligibility: 'Any Graduate', exam_date: 'Nov 2024' },
  { id: '3', name: 'CUET PG', conducting_body: 'NTA', official_link: 'https://cuet.nta.nic.in', application_status: 'Open', last_date: '2024-12-20', eligibility: 'Undergraduate Students', exam_date: 'March 2025' },
  { id: '4', name: 'IIT JAM', conducting_body: 'IITs', official_link: 'https://jam.iitm.ac.in', application_status: 'Closed', last_date: '2024-10-15', eligibility: 'BSc Graduate', exam_date: 'Feb 2025' },
];

export const MOCK_UNIVERSITIES = [
  { id: '1', name: 'Indian Institute of Science (IISc)', type: 'Central', location: 'Bangalore', website: 'https://iisc.ac.in', ranking: 1, courses: ['MSc', 'MTech', 'PhD'] },
  { id: '2', name: 'Delhi University (DU)', type: 'Central', location: 'New Delhi', website: 'https://du.ac.in', ranking: 11, courses: ['MA', 'MSc', 'MCom', 'MBA'] },
  { id: '3', name: 'Anna University', type: 'State', location: 'Chennai', website: 'https://annauniv.edu', ranking: 18, courses: ['MTech', 'MBA', 'MCA'] },
  { id: '4', name: 'Jawaharlal Nehru University (JNU)', type: 'Central', location: 'New Delhi', website: 'https://jnu.ac.in', ranking: 2, courses: ['MA', 'MSc', 'PhD'] },
];
