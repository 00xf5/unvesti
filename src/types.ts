export type PageRoute = 
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'research'
  | 'campus-life'
  | 'people'
  | 'contact'
  | 'news'
  | 'events';

export type AcademicLevel = 'Undergraduate' | 'Graduate' | 'Doctoral' | 'Certificate';

export interface MajorProgram {
  id: string;
  name: string;
  degree: 'B.S.' | 'B.A.' | 'M.S.' | 'M.A.' | 'Ph.D.' | 'B.F.A.' | 'B.B.A.';
  level: AcademicLevel;
  college: 'College of Engineering & Computing' | 'College of Arts & Sciences' | 'School of Business & Economics' | 'College of Health & Life Sciences' | 'School of Architecture & Design';
  department: string;
  credits: number;
  durationYears: number;
  description: string;
  careerOutcomes: string[];
  sampleCourses: string[];
  medianStartingSalary: string;
  featured?: boolean;
  stemDesignated?: boolean;
  image: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  department: string;
  level: '100-Level' | '200-Level' | '300-Level' | '400-Level' | 'Graduate';
  credits: number;
  description: string;
  prerequisites?: string;
  instructor: string;
  termOffered: string[];
  schedule: string;
  enrolled: number;
  capacity: number;
}

export interface FacultyMember {
  id: string;
  name: string;
  title: string;
  role: 'Faculty' | 'Staff' | 'Emeritus' | 'Doctoral Fellow';
  college: string;
  department: string;
  email: string;
  phone: string;
  office: string;
  officeHours: string;
  bio: string;
  researchInterests: string[];
  publications: string[];
  education: string[];
  image: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Academics' | 'Research' | 'Campus Life' | 'Athletics' | 'Innovation' | 'Alumni';
  date: string;
  readTime: string;
  summary: string;
  content: string[];
  author: string;
  authorTitle: string;
  image: string;
  featured?: boolean;
  tags: string[];
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Academic' | 'Arts & Culture' | 'Athletics' | 'Career & Networking' | 'Campus Community' | 'Admissions';
  date: string;
  day: string;
  month: string;
  time: string;
  location: string;
  description: string;
  speaker?: string;
  cost?: string;
  rsvpRequired?: boolean;
  image: string;
}

export interface CampusBuilding {
  id: string;
  name: string;
  code: string;
  category: 'Academic' | 'Residential' | 'Dining' | 'Recreation' | 'Library' | 'Administration' | 'Healthcare';
  x: number; // SVG coordinate percent
  y: number; // SVG coordinate percent
  description: string;
  facilities: string[];
  hours: string;
  accessibilityNotes: string;
  image: string;
  address: string;
}

export interface ResearchCenter {
  id: string;
  name: string;
  focusArea: string;
  director: string;
  funding: string;
  activeProjects: string[];
  recentBreakthroughs: string[];
  image: string;
}

export interface StudentClub {
  id: string;
  name: string;
  category: 'Academic & Professional' | 'Arts & Media' | 'Cultural & Identity' | 'Community Service' | 'Sports & Outdoors' | 'Technology & Gaming';
  membersCount: number;
  meetingTimes: string;
  description: string;
  president: string;
  email: string;
  image: string;
}

export interface ResidenceHall {
  id: string;
  name: string;
  type: 'First-Year Living' | 'Upperclass Suites' | 'Graduate Apartments' | 'Living-Learning Communities';
  capacity: number;
  roomTypes: string[];
  amenities: string[];
  ratesPerSemester: string;
  description: string;
  image: string;
}
