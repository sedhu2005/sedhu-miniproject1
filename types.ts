
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  degree?: string;
  specialization?: string;
  cgpa?: string;
  skills: string[];
  interests: string[];
  careerPreference: 'Job' | 'Higher Studies' | 'Both';
}

export interface CareerRecommendation {
  title: string;
  description: string;
  skills_required: string[];
  soft_skills: string[];
  salary: string;
  eligibility: string;
  growth_path: string;
  match_score: number;
}

export interface PGProgramRecommendation {
  program_name: string;
  duration: string;
  top_universities: string[];
  exams_required: string[];
  approx_fee: string;
  application_status: 'Open' | 'Closed';
}

export interface Exam {
  id: string;
  name: string;
  conducting_body: string;
  official_link: string;
  application_status: 'Open' | 'Closed' | 'Upcoming';
  last_date: string;
  eligibility: string;
  exam_date: string;
}

export interface University {
  id: string;
  name: string;
  type: 'Central' | 'State' | 'Private';
  location: string;
  website: string;
  ranking: number;
  courses: string[];
}

export interface RecommendationResponse {
  careers: CareerRecommendation[];
  pg_programs: PGProgramRecommendation[];
}
